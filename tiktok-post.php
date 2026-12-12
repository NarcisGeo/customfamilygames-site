<?php
/*
 * Custom Family Games – private TikTok posting page.
 * Lets the business owner log in with TikTok and post a video to the
 * Custom Family Games TikTok account, following TikTok's Content Posting
 * API UX guidelines. Not linked from the site, password protected.
 *
 * Secrets live OUTSIDE public_html, in /home/customfa/cfg-private/tiktok.php:
 *   <?php return [
 *     'client_key'     => '...',
 *     'client_secret'  => '...',
 *     'admin_password' => '...',   // password for this page
 *     'redirect_uri'   => 'https://customfamilygames.ro/tiktok-post.php',
 *   ];
 */

declare(strict_types=1);
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');

session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => !empty($_SERVER['HTTPS']), 'httponly' => true, 'samesite' => 'Lax']);
session_name('cfg_tt');
session_start();

const TT_AUTH   = 'https://www.tiktok.com/v2/auth/authorize/';
const TT_API    = 'https://open.tiktokapis.com';
const TT_SCOPES = 'user.info.basic,video.upload,video.publish';
const MAX_BYTES = 250 * 1024 * 1024;

$CFG_FILE = getenv('CFG_TIKTOK_CONFIG') ?: dirname(__DIR__) . '/cfg-private/tiktok.php';
$cfg = is_file($CFG_FILE) ? require $CFG_FILE : null;
$self = strtok($_SERVER['REQUEST_URI'] ?? '/tiktok-post.php', '?');

function h(?string $s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function json_out(array $data, int $code = 200): void {
    http_response_code($code); header('Content-Type: application/json; charset=utf-8'); echo json_encode($data); exit;
}
function csrf(): string { if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16)); return $_SESSION['csrf']; }
function csrf_ok(): bool { return isset($_POST['csrf'], $_SESSION['csrf']) && hash_equals($_SESSION['csrf'], (string)$_POST['csrf']); }

/** Call the TikTok API (JSON). Returns [httpCode, decodedBody]. */
function tt_request(string $method, string $url, ?array $json = null, ?string $token = null, ?array $form = null): array {
    if (function_exists('tt_fake')) return tt_fake($method, $url, $json, $form);   // local tests only
    $ch = curl_init($url);
    $headers = [];
    if ($token) $headers[] = 'Authorization: Bearer ' . $token;
    if ($json !== null) { $headers[] = 'Content-Type: application/json; charset=UTF-8'; curl_setopt($ch, CURLOPT_POSTFIELDS, $json === [] ? '{}' : json_encode($json)); }
    if ($form !== null) { $headers[] = 'Content-Type: application/x-www-form-urlencoded'; curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($form)); }
    curl_setopt_array($ch, [CURLOPT_CUSTOMREQUEST => $method, CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_TIMEOUT => 60]);
    $body = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    return [$code, json_decode((string)$body, true) ?: []];
}

/** Upload the video file to TikTok's upload URL in chunks. */
function tt_upload_file(string $uploadUrl, string $path, string $mime, int $size, int $chunk, int $count): bool {
    if (function_exists('tt_fake_upload')) return tt_fake_upload();
    $fh = fopen($path, 'rb');
    for ($i = 0; $i < $count; $i++) {
        $start = $i * $chunk;
        $len = ($i === $count - 1) ? $size - $start : $chunk;
        fseek($fh, $start); $data = fread($fh, $len);
        $ch = curl_init($uploadUrl);
        curl_setopt_array($ch, [CURLOPT_CUSTOMREQUEST => 'PUT', CURLOPT_POSTFIELDS => $data, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 300,
            CURLOPT_HTTPHEADER => ['Content-Type: ' . $mime, 'Content-Length: ' . $len, 'Content-Range: bytes ' . $start . '-' . ($start + $len - 1) . '/' . $size]]);
        curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
        if ($code >= 300) { fclose($fh); return false; }
    }
    fclose($fh);
    return true;
}

function token(): ?string {
    if (empty($_SESSION['tt']['access_token'])) return null;
    if (($_SESSION['tt']['expires_at'] ?? 0) < time() + 60) { unset($_SESSION['tt']); return null; }
    return $_SESSION['tt']['access_token'];
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$error = '';

/* ---------- not configured ---------- */
if (!$cfg || empty($cfg['client_key']) || empty($cfg['client_secret']) || empty($cfg['admin_password'])) {
    $page = 'setup';
}
/* ---------- page password ---------- */
elseif (empty($_SESSION['admin'])) {
    $page = 'password';
    if ($action === 'login' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $pw = (string)($_POST['password'] ?? '');
        $stored = (string)$cfg['admin_password'];
        $ok = str_starts_with($stored, '$2y$') ? password_verify($pw, $stored) : hash_equals($stored, $pw);
        if ($ok) { session_regenerate_id(true); $_SESSION['admin'] = true; header('Location: ' . $self); exit; }
        sleep(2); $error = 'Wrong password.';
    }
}
else {
    $redirect = $cfg['redirect_uri'] ?? ('https://' . ($_SERVER['HTTP_HOST'] ?? 'customfamilygames.ro') . $self);

    if ($action === 'logout') { session_destroy(); header('Location: ' . $self); exit; }
    if ($action === 'disconnect') { unset($_SESSION['tt']); header('Location: ' . $self); exit; }

    /* start TikTok login */
    if ($action === 'connect') {
        $_SESSION['oauth_state'] = bin2hex(random_bytes(16));
        $q = http_build_query(['client_key' => $cfg['client_key'], 'scope' => TT_SCOPES, 'response_type' => 'code', 'redirect_uri' => $redirect, 'state' => $_SESSION['oauth_state']]);
        header('Location: ' . TT_AUTH . '?' . $q); exit;
    }

    /* TikTok sends the user back here */
    if (isset($_GET['code']) || isset($_GET['error'])) {
        if (isset($_GET['error'])) {
            $error = 'TikTok login was cancelled or refused: ' . ($_GET['error_description'] ?? $_GET['error']);
        } elseif (!isset($_GET['state'], $_SESSION['oauth_state']) || !hash_equals($_SESSION['oauth_state'], (string)$_GET['state'])) {
            $error = 'Login check failed (state mismatch). Please try again.';
        } else {
            [$code, $res] = tt_request('POST', TT_API . '/v2/oauth/token/', null, null, [
                'client_key' => $cfg['client_key'], 'client_secret' => $cfg['client_secret'],
                'code' => (string)$_GET['code'], 'grant_type' => 'authorization_code', 'redirect_uri' => $redirect]);
            if ($code === 200 && !empty($res['access_token'])) {
                $_SESSION['tt'] = ['access_token' => $res['access_token'], 'open_id' => $res['open_id'] ?? '', 'scope' => $res['scope'] ?? '',
                                   'expires_at' => time() + (int)($res['expires_in'] ?? 3600)];
                unset($_SESSION['oauth_state']);
                header('Location: ' . $self); exit;
            }
            $error = 'Could not finish TikTok login: ' . ($res['error_description'] ?? $res['error'] ?? 'unknown error');
        }
    }

    $tok = token();

    /* ---------- AJAX: post the video ---------- */
    if ($action === 'post' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!$tok) json_out(['ok' => false, 'error' => 'Your TikTok login expired. Please log in again.'], 401);
        if (!csrf_ok()) json_out(['ok' => false, 'error' => 'Session expired. Reload the page.'], 403);
        $f = $_FILES['video'] ?? null;
        if (!$f || $f['error'] !== UPLOAD_ERR_OK) json_out(['ok' => false, 'error' => 'The video did not upload to the server (check the file size).'], 400);
        $size = (int)$f['size'];
        if ($size <= 0 || $size > MAX_BYTES) json_out(['ok' => false, 'error' => 'The video must be smaller than 250 MB.'], 400);
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']) ?: 'video/mp4';
        if (!in_array($mime, ['video/mp4', 'video/quicktime', 'video/webm'], true)) json_out(['ok' => false, 'error' => 'Use an MP4, MOV or WebM video.'], 400);

        $privacy = (string)($_POST['privacy_level'] ?? '');
        $allowed = $_SESSION['creator']['privacy_level_options'] ?? [];
        if ($privacy === '' || !in_array($privacy, $allowed, true)) json_out(['ok' => false, 'error' => 'Choose who can view this video.'], 422);
        $brandOrganic = !empty($_POST['disclose']) && !empty($_POST['brand_organic']);
        $brandContent = !empty($_POST['disclose']) && !empty($_POST['brand_content']);
        if (!empty($_POST['disclose']) && !$brandOrganic && !$brandContent) json_out(['ok' => false, 'error' => 'Select "Your brand", "Branded content" or both, or turn off the disclosure.'], 422);
        if ($brandContent && $privacy === 'SELF_ONLY') json_out(['ok' => false, 'error' => 'Branded content cannot be private.'], 422);
        $title = mb_substr(trim((string)($_POST['title'] ?? '')), 0, 2200, 'UTF-8');

        // chunking rules: one chunk up to 64 MB, otherwise 10 MB chunks with the remainder in the last one
        $chunk = $size <= 64 * 1024 * 1024 ? $size : 10 * 1024 * 1024;
        $count = intdiv($size, $chunk);

        $c = $_SESSION['creator'] ?? [];
        [$code, $res] = tt_request('POST', TT_API . '/v2/post/publish/video/init/', [
            'post_info' => [
                'title' => $title,
                'privacy_level' => $privacy,
                'disable_comment' => empty($_POST['allow_comment']) || !empty($c['comment_disabled']),
                'disable_duet' => empty($_POST['allow_duet']) || !empty($c['duet_disabled']),
                'disable_stitch' => empty($_POST['allow_stitch']) || !empty($c['stitch_disabled']),
                'brand_content_toggle' => $brandContent,
                'brand_organic_toggle' => $brandOrganic,
            ],
            'source_info' => ['source' => 'FILE_UPLOAD', 'video_size' => $size, 'chunk_size' => $chunk, 'total_chunk_count' => $count],
        ], $tok);
        $err = $res['error']['code'] ?? '';
        if ($code !== 200 || ($err !== '' && $err !== 'ok') || empty($res['data']['upload_url'])) {
            json_out(['ok' => false, 'error' => 'TikTok refused the post: ' . ($res['error']['message'] ?? $err ?: 'HTTP ' . $code)], 502);
        }
        if (!tt_upload_file($res['data']['upload_url'], $f['tmp_name'], $mime, $size, $chunk, $count)) {
            json_out(['ok' => false, 'error' => 'Uploading the video to TikTok failed. Try again.'], 502);
        }
        json_out(['ok' => true, 'publish_id' => $res['data']['publish_id']]);
    }

    /* ---------- AJAX: check post status ---------- */
    if ($action === 'status' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!$tok) json_out(['ok' => false, 'error' => 'Login expired.'], 401);
        if (!csrf_ok()) json_out(['ok' => false, 'error' => 'Session expired.'], 403);
        [$code, $res] = tt_request('POST', TT_API . '/v2/post/publish/status/fetch/', ['publish_id' => (string)($_POST['publish_id'] ?? '')], $tok);
        json_out(['ok' => $code === 200, 'status' => $res['data']['status'] ?? 'UNKNOWN', 'fail_reason' => $res['data']['fail_reason'] ?? '']);
    }

    /* ---------- who is posting: creator info (required on every visit) ---------- */
    $creator = null;
    if ($tok) {
        [$code, $res] = tt_request('POST', TT_API . '/v2/post/publish/creator_info/query/', [], $tok);
        if ($code === 200 && !empty($res['data'])) {
            $creator = $res['data']; $_SESSION['creator'] = $creator;
        } else {
            $error = 'TikTok says this account cannot post right now: ' . ($res['error']['message'] ?? 'try again later') . '.';
        }
    }
    $page = $tok ? 'post' : 'connect';
}

$privacyLabels = ['PUBLIC_TO_EVERYONE' => 'Everyone', 'MUTUAL_FOLLOW_FRIENDS' => 'Friends', 'FOLLOWER_OF_CREATOR' => 'Followers', 'SELF_ONLY' => 'Only me'];
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Post to TikTok – Custom Family Games</title>
<link rel="icon" type="image/png" href="images/favicon-32.png?v=2">
<style>
:root{--green:#2f8f4e;--dark:#1d3a26;--orange:#ff8c28;--line:#e3dcc6;--bg:#faf6e8}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--dark)}
header{background:var(--green);color:#fff;padding:12px 20px;display:flex;align-items:center;gap:12px}
header img{height:42px}header b{font-size:18px}header .sp{flex:1}header a{color:#fff;font-size:14px}
main{max-width:760px;margin:24px auto;padding:0 16px}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px;margin-bottom:18px}
h1{font-size:22px;margin:0 0 6px}h2{font-size:16px;margin:18px 0 8px}
p.muted{color:#5d6b60;margin:4px 0 0;font-size:14px}
label.f{display:block;font-weight:600;margin:16px 0 6px}
input[type=password],input[type=file],select,textarea{width:100%;padding:10px 12px;border:1px solid #cfc6a8;border-radius:10px;font:inherit;background:#fff}
textarea{min-height:110px;resize:vertical}
.btn{display:inline-block;border:0;border-radius:999px;padding:12px 22px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none}
.btn-tt{background:#000;color:#fff}.btn-main{background:var(--orange);color:#fff}.btn:disabled{opacity:.45;cursor:not-allowed}
.err{background:#fde8e6;border:1px solid #f1b3ab;color:#8a1f12;padding:10px 14px;border-radius:10px;margin-bottom:16px}
.ok{background:#e6f5ea;border:1px solid #a9d8b5;padding:10px 14px;border-radius:10px}
.creator{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:12px;background:#fbfaf4}
.creator img{width:48px;height:48px;border-radius:50%;object-fit:cover}
.row{display:flex;gap:20px;flex-wrap:wrap}.row label{display:flex;align-items:center;gap:8px;font-weight:500}
.row label.off{color:#9aa39c}
.sw{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px}
.note{font-size:13px;color:#5d6b60;margin-top:6px}
video{width:100%;max-height:420px;border-radius:12px;background:#000;margin-top:10px;display:none}
.counter{text-align:right;font-size:12px;color:#7a857c}
.legal{font-size:13px;color:#5d6b60;margin-top:16px}.legal a{color:var(--dark)}
.hint{display:none;font-size:13px;margin-top:6px;padding:8px 10px;border-radius:8px;background:#fff6e8;border:1px solid #f2d3a6}
.prog{height:8px;background:#eee;border-radius:99px;overflow:hidden;margin-top:12px;display:none}.prog div{height:100%;width:0;background:var(--green);transition:width .2s}
</style>
</head>
<body>
<header>
  <img src="images/logo2.png" alt="Custom Family Games">
  <b>Post to TikTok</b><span class="sp"></span>
  <?php if (!empty($_SESSION['admin'])): ?><a href="?action=logout">Log out</a><?php endif; ?>
</header>
<main>
<?php if ($error): ?><div class="err"><?= h($error) ?></div><?php endif; ?>

<?php if ($page === 'setup'): ?>
  <div class="card"><h1>Not set up yet</h1>
  <p class="muted">Create <code>/home/customfa/cfg-private/tiktok.php</code> in cPanel File Manager with the TikTok client key, client secret and a password for this page.</p></div>

<?php elseif ($page === 'password'): ?>
  <div class="card"><h1>Custom Family Games</h1><p class="muted">This page is private. Enter the password to continue.</p>
  <form method="post" action="?action=login">
    <label class="f" for="pw">Password</label>
    <input id="pw" type="password" name="password" autocomplete="current-password" required autofocus>
    <p style="margin-top:18px"><button class="btn btn-main" type="submit">Continue</button></p>
  </form></div>

<?php elseif ($page === 'connect'): ?>
  <div class="card"><h1>Connect your TikTok account</h1>
  <p class="muted">Log in with TikTok to post videos from Custom Family Games events to your TikTok profile. We ask for permission to read your basic profile (name and photo) and to upload and post videos you choose here.</p>
  <p style="margin-top:20px"><a class="btn btn-tt" href="?action=connect">Continue with TikTok</a></p></div>

<?php elseif ($page === 'post' && $creator): $opts = $creator['privacy_level_options'] ?? []; ?>
  <div class="card">
    <h1>New TikTok post</h1>
    <div class="creator">
      <?php if (!empty($creator['creator_avatar_url'])): ?><img src="<?= h($creator['creator_avatar_url']) ?>" alt=""><?php endif; ?>
      <div><div style="font-size:13px;color:#5d6b60">Posting to</div><b><?= h($creator['creator_nickname'] ?? $creator['creator_username'] ?? 'your TikTok account') ?></b></div>
      <span style="flex:1"></span><a href="?action=disconnect" style="font-size:13px;color:var(--dark)">Switch account</a>
    </div>

    <form id="postForm" enctype="multipart/form-data">
      <input type="hidden" name="csrf" value="<?= h(csrf()) ?>">

      <label class="f" for="video">Video</label>
      <input id="video" type="file" name="video" accept="video/mp4,video/quicktime,video/webm" required>
      <div class="note">MP4, MOV or WebM. Longest video this account can post: <?= (int)($creator['max_video_post_duration_sec'] ?? 0) ?> seconds.</div>
      <video id="preview" controls playsinline muted></video>
      <div class="hint" id="durHint"></div>

      <label class="f" for="title">Caption</label>
      <textarea id="title" name="title" maxlength="2200" placeholder="Write a caption, add #hashtags"></textarea>
      <div class="counter"><span id="cnt">0</span> / 2200</div>

      <label class="f" for="privacy">Who can view this video</label>
      <select id="privacy" name="privacy_level" required>
        <option value="" selected disabled>Select who can view this video</option>
        <?php foreach ($opts as $o): ?><option value="<?= h($o) ?>"><?= h($privacyLabels[$o] ?? $o) ?></option><?php endforeach; ?>
      </select>

      <h2>Allow users to</h2>
      <div class="row">
        <label class="<?= !empty($creator['comment_disabled']) ? 'off' : '' ?>"><input type="checkbox" name="allow_comment" value="1" <?= !empty($creator['comment_disabled']) ? 'disabled' : '' ?>> Comment</label>
        <label class="<?= !empty($creator['duet_disabled']) ? 'off' : '' ?>"><input type="checkbox" name="allow_duet" value="1" <?= !empty($creator['duet_disabled']) ? 'disabled' : '' ?>> Duet</label>
        <label class="<?= !empty($creator['stitch_disabled']) ? 'off' : '' ?>"><input type="checkbox" name="allow_stitch" value="1" <?= !empty($creator['stitch_disabled']) ? 'disabled' : '' ?>> Stitch</label>
      </div>
      <?php if (!empty($creator['comment_disabled']) || !empty($creator['duet_disabled']) || !empty($creator['stitch_disabled'])): ?>
        <div class="note">Greyed-out options are turned off in your TikTok privacy settings.</div>
      <?php endif; ?>

      <div class="sw">
        <div><b>Disclose video content</b><div class="note">Turn on to show that this video promotes goods or services in exchange for something of value. Your video could promote yourself, a third party, or both.</div></div>
        <input type="checkbox" id="disclose" name="disclose" value="1" style="width:22px;height:22px">
      </div>
      <div id="discloseBox" style="display:none;margin-top:10px;padding-left:4px">
        <label style="display:block;margin:8px 0"><input type="checkbox" name="brand_organic" id="brandOrganic" value="1"> <b>Your brand</b><div class="note" style="margin-left:24px">You are promoting yourself or your own business. This video will be classified as Brand Organic.</div></label>
        <label style="display:block;margin:8px 0"><input type="checkbox" name="brand_content" id="brandContent" value="1"> <b>Branded content</b><div class="note" style="margin-left:24px">You are promoting another brand or a third party. This video will be classified as Branded Content.</div></label>
        <div class="hint" id="labelHint"></div>
        <div class="hint" id="pickHint">You need to indicate if your content promotes yourself, a third party, or both.</div>
      </div>

      <div class="legal" id="legal">By posting, you agree to TikTok's <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noopener">Music Usage Confirmation</a>.</div>

      <p style="margin-top:20px"><button class="btn btn-main" id="postBtn" type="submit" disabled>Post to TikTok</button></p>
      <div class="prog" id="prog"><div></div></div>
      <div id="result" style="margin-top:14px"></div>
    </form>
  </div>
  <script>
  const maxDur = <?= (int)($creator['max_video_post_duration_sec'] ?? 0) ?>;
  const f = document.getElementById('postForm'), btn = document.getElementById('postBtn'), vid = document.getElementById('video'),
        prev = document.getElementById('preview'), priv = document.getElementById('privacy'), dis = document.getElementById('disclose'),
        box = document.getElementById('discloseBox'), bo = document.getElementById('brandOrganic'), bc = document.getElementById('brandContent'),
        legal = document.getElementById('legal'), lh = document.getElementById('labelHint'), ph = document.getElementById('pickHint'),
        dh = document.getElementById('durHint'), res = document.getElementById('result'), prog = document.getElementById('prog');
  let durOk = false, busy = false;
  document.getElementById('title').addEventListener('input', e => document.getElementById('cnt').textContent = e.target.value.length);
  vid.addEventListener('change', () => {
    durOk = false; dh.style.display = 'none';
    const file = vid.files[0]; if (!file) { prev.style.display = 'none'; check(); return; }
    prev.src = URL.createObjectURL(file); prev.style.display = 'block';
    prev.onloadedmetadata = () => {
      durOk = !maxDur || prev.duration <= maxDur;
      if (!durOk) { dh.textContent = 'This video is ' + Math.round(prev.duration) + ' s long. This account can post up to ' + maxDur + ' s.'; dh.style.display = 'block'; }
      check();
    };
  });
  function check() {
    box.style.display = dis.checked ? 'block' : 'none';
    const selfOnly = [...priv.options].find(o => o.value === 'SELF_ONLY');
    if (selfOnly) { selfOnly.disabled = dis.checked && bc.checked; if (selfOnly.disabled && priv.value === 'SELF_ONLY') priv.value = ''; }
    const needPick = dis.checked && !bo.checked && !bc.checked;
    ph.style.display = needPick ? 'block' : 'none';
    if (dis.checked && (bo.checked || bc.checked)) {
      lh.textContent = bc.checked ? 'Your video will be labeled as "Paid partnership".' : 'Your video will be labeled as "Promotional content".';
      lh.style.display = 'block';
    } else lh.style.display = 'none';
    legal.innerHTML = (dis.checked && bc.checked)
      ? 'By posting, you agree to TikTok\'s <a href="https://www.tiktok.com/legal/page/global/bc-policy/en" target="_blank" rel="noopener">Branded Content Policy</a> and <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noopener">Music Usage Confirmation</a>.'
      : 'By posting, you agree to TikTok\'s <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noopener">Music Usage Confirmation</a>.';
    btn.disabled = busy || !vid.files[0] || !durOk || !priv.value || needPick;
    if (dis.checked && bc.checked && selfOnly) selfOnly.title = 'Branded content visibility cannot be set to private.';
  }
  [priv, dis, bo, bc].forEach(el => el.addEventListener('change', check));
  f.addEventListener('submit', e => {
    e.preventDefault(); if (btn.disabled) return;
    busy = true; check(); res.innerHTML = ''; prog.style.display = 'block';
    const xhr = new XMLHttpRequest(); xhr.open('POST', '?action=post');
    xhr.upload.onprogress = ev => { if (ev.lengthComputable) prog.firstElementChild.style.width = Math.round(ev.loaded / ev.total * 100) + '%'; };
    xhr.onload = () => {
      let d = {}; try { d = JSON.parse(xhr.responseText); } catch (_) {}
      if (!d.ok) { busy = false; check(); prog.style.display = 'none'; res.innerHTML = '<div class="err"></div>'; res.firstChild.textContent = d.error || 'Something went wrong.'; return; }
      res.innerHTML = '<div class="ok">Your video was sent to TikTok. It can take a few minutes to be processed and appear on your profile. <span id="st">Status: processing…</span></div>';
      poll(d.publish_id, 0);
    };
    xhr.onerror = () => { busy = false; check(); res.innerHTML = '<div class="err">Network error. Try again.</div>'; };
    xhr.send(new FormData(f));
  });
  function poll(id, n) {
    const fd = new FormData(); fd.append('csrf', f.csrf.value); fd.append('publish_id', id);
    fetch('?action=status', {method: 'POST', body: fd}).then(r => r.json()).then(d => {
      const st = document.getElementById('st'); if (!st) return;
      const map = {PROCESSING_UPLOAD: 'uploading…', PROCESSING_DOWNLOAD: 'processing…', SEND_TO_USER_INBOX: 'sent to your TikTok inbox', PUBLISH_COMPLETE: 'published ✓', FAILED: 'failed'};
      st.textContent = 'Status: ' + (map[d.status] || d.status) + (d.fail_reason ? ' (' + d.fail_reason + ')' : '');
      if (d.status === 'PUBLISH_COMPLETE' || d.status === 'FAILED') { busy = false; check(); return; }
      if (n < 40) setTimeout(() => poll(id, n + 1), Math.min(3000 + n * 1000, 10000));
    }).catch(() => {});
  }
  </script>
<?php else: ?>
  <div class="card"><h1>TikTok is not available right now</h1><p class="muted">Try again in a few minutes, or <a href="?action=disconnect">log in with TikTok again</a>.</p></div>
<?php endif; ?>
</main>
</body>
</html>
