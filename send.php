<?php
// Quote form handler: emails the request to the business address.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$TO   = 'office@customfamilygames.ro';
$FROM = 'office@customfamilygames.ro';   // must be an address on this domain

function out($ok, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
function clean($v, $max) {
    $v = trim((string)$v);
    $v = str_replace(["\0"], '', $v);
    return mb_substr($v, 0, $max, 'UTF-8');
}
function oneline($v) { return trim(preg_replace('/[\r\n]+/', ' ', $v)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 405);

// honeypot: real people leave this empty
if (!empty($_POST['website'])) out(true);

$name    = oneline(clean($_POST['name'] ?? '', 120));
$address = oneline(clean($_POST['address'] ?? '', 250));
$contact = oneline(clean($_POST['contact'] ?? '', 150));
$details = clean($_POST['details'] ?? '', 3000);
$sources = ['facebook' => 'Facebook', 'instagram' => 'Instagram', 'tiktok' => 'TikTok', 'google' => 'Căutare pe Google', 'recomandare' => 'Recomandare', 'eveniment' => 'A văzut jocurile la un eveniment', 'altceva' => 'Altceva'];
$source  = $sources[$_POST['source'] ?? ''] ?? 'nespecificat';
$evdate  = clean($_POST['event_date'] ?? '', 10);
$evdate  = (preg_match('#^(\d{2})/(\d{2})/(\d{4})$#', $evdate, $dm) && checkdate((int)$dm[2], (int)$dm[1], (int)$dm[3])) ? $evdate : 'nespecificată';
$guests  = (int)($_POST['guests'] ?? 0);
$guests  = ($guests > 0 && $guests <= 5000) ? (string)$guests : 'nespecificat';
$lang    = (($_POST['lang'] ?? 'ro') === 'en') ? 'en' : 'ro';

if ($name === '' || $address === '' || $contact === '' || $details === '') out(false, 422);

$isEmail = filter_var($contact, FILTER_VALIDATE_EMAIL);
$digits  = preg_replace('/\D/', '', $contact);
if (!$isEmail && strlen($digits) < 7) out(false, 422);

// very simple rate limit: one request per 20 s per visitor
$key = sys_get_temp_dir() . '/cfg_q_' . md5(($_SERVER['REMOTE_ADDR'] ?? '') . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? ''));
if (is_file($key) && time() - filemtime($key) < 20) out(false, 429);
@touch($key);

$subject = '=?UTF-8?B?' . base64_encode('Cerere ofertă – ' . $name) . '?=';
$body  = "Cerere nouă de ofertă de pe customfamilygames.ro\n\n";
$body .= "Nume: $name\n";
$body .= "Adresa evenimentului: $address\n";
$body .= "Telefon / email: $contact\n";
$body .= "Data evenimentului: $evdate\n";
$body .= "Număr de invitați: $guests\n";
$body .= "De unde a aflat de noi: $source\n";
$body .= "Limba site: $lang\n\n";
$body .= "Detalii:\n$details\n";

$headers  = "From: Custom Family Games <$FROM>\r\n";
if ($isEmail) $headers .= 'Reply-To: ' . $contact . "\r\n";
$headers .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";

$sent = @mail($TO, $subject, $body, $headers, '-f' . $FROM);
out((bool)$sent, $sent ? 200 : 500);
