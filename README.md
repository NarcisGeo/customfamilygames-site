# customfamilygames.ro
Static site (index.html, games.html, about.html). Contact details: config.js. Games: games-data.js + games.html. Images: images/, video/.

## Povești de la evenimente (posts)
Page: povesti.html (list) and povesti.html?p=<slug> (one story). The newest 3 also show on the Home page.
To add a story: put photos in images/povesti/<slug>/ and copy a block at the TOP of posts-data.js (title, summary, text in RO and EN, date, photos, games). Nothing else to change.

## Private TikTok posting page (tiktok-post.php)
Not linked from the site; protected by a password. Used to post to TikTok through the CFG TikTok app (Login Kit + Content Posting API).
Secrets are NOT in this repository. Create this file on the server with cPanel File Manager (outside public_html):

/home/customfa/cfg-private/tiktok.php
<?php return [
  'client_key'     => 'PASTE_CLIENT_KEY',
  'client_secret'  => 'PASTE_CLIENT_SECRET',
  'admin_password' => 'CHOOSE_A_PASSWORD',
  'redirect_uri'   => 'https://customfamilygames.ro/tiktok-post.php',
];

The redirect URI must also be listed in the TikTok app (Login Kit > Redirect URI).
