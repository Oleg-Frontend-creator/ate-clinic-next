<?php
// lead.php — отправка заявки в Telegram + email

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$BOT_TOKEN   = '8672930869:AAHIIn-rlKfQNI3DiAk0arPTiLjF39ZzAVU';
$CHAT_ID     = '-5176211015';
$EMAIL_TO    = 'oleggrom12@gmail.com';
$EMAIL_FROM  = 'noreply@ate-clinic.ru';
$SITE_NAME   = 'АТЕ Клиник';

$body = json_decode(file_get_contents('php://input'), true);

if (empty($body['text'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'No text provided']);
    exit;
}

$rawText = $body['text'];
$name      = $body['name']      ?? '';
$phone     = $body['phone']     ?? '';
$direction = $body['direction'] ?? '';
$comment   = $body['comment']   ?? '';
$time      = date('d.m.Y H:i', time() + 3 * 3600); // МСК

// ── 1. Telegram ──────────────────────────────────────────────
$tgResponse = file_get_contents(
    "https://api.telegram.org/bot{$BOT_TOKEN}/sendMessage",
    false,
    stream_context_create([
        'http' => [
            'method'  => 'POST',
            'header'  => 'Content-Type: application/json',
            'content' => json_encode([
                'chat_id'    => $CHAT_ID,
                'text'       => $rawText,
                'parse_mode' => 'Markdown',
            ]),
        ],
    ])
);
$tgOk = $tgResponse !== false;

// ── 2. Email ─────────────────────────────────────────────────
$subject = "=?UTF-8?B?" . base64_encode("Новая заявка — {$SITE_NAME}") . "?=";

$emailHtml = buildEmailHtml($name, $phone, $direction, $comment, $time, $SITE_NAME);

$boundary = md5(uniqid());
$headers  = implode("\r\n", [
    "From: {$SITE_NAME} <{$EMAIL_FROM}>",
    "MIME-Version: 1.0",
    "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
    "X-Mailer: PHP/" . phpversion(),
]);

$plainText = "Новая заявка с сайта {$SITE_NAME}\n\n"
    . "Имя: {$name}\n"
    . "Телефон: {$phone}\n"
    . ($direction ? "Направление: {$direction}\n" : "")
    . ($comment   ? "Комментарий: {$comment}\n"   : "")
    . "Время: {$time}";

$message = "--{$boundary}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($plainText)) . "\r\n"
    . "--{$boundary}\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($emailHtml)) . "\r\n"
    . "--{$boundary}--";

$mailOk = mail($EMAIL_TO, $subject, $message, $headers);

// ── Ответ ─────────────────────────────────────────────────────
if (!$tgOk && !$mailOk) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Both channels failed']);
    exit;
}

echo json_encode(['ok' => true, 'tg' => $tgOk, 'mail' => $mailOk]);
exit;

// ── HTML письма ───────────────────────────────────────────────
function buildEmailHtml(
    string $name,
    string $phone,
    string $direction,
    string $comment,
    string $time,
    string $siteName
): string {
    $rows = '';

    $fields = [
        ['👤 Имя',          $name],
        ['📞 Телефон',       $phone],
        ['🏥 Направление',   $direction],
        ['💬 Комментарий',   $comment],
        ['🕐 Время заявки',  $time],
    ];

    foreach ($fields as [$label, $value]) {
        if ($value === '') continue;
        $labelEsc = htmlspecialchars($label);
        $valueEsc = htmlspecialchars($value);
        $rows .= "
        <tr>
            <td style=\"padding:10px 16px;font-size:13px;color:#64748b;
                        white-space:nowrap;width:1%;border-bottom:1px solid #e2e8f0;\">
                {$labelEsc}
            </td>
            <td style=\"padding:10px 16px;font-size:14px;color:#1e293b;font-weight:600;
                        border-bottom:1px solid #e2e8f0;\">
                {$valueEsc}
            </td>
        </tr>";
    }

    $siteEsc = htmlspecialchars($siteName);

    return <<<HTML
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Новая заявка — {$siteEsc}</title>
</head>
<body style="margin:0;padding:0;background:#f0f7ff;
             font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f7ff;padding:40px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0"
             style="max-width:520px;background:#ffffff;border-radius:16px;
                    overflow:hidden;box-shadow:0 4px 24px rgba(0,48,135,0.10);">

        <!-- Шапка -->
        <tr>
          <td style="background:linear-gradient(135deg,#003087,#004aad);
                     padding:28px 32px 24px;">
            <p style="margin:0 0 4px;font-size:11px;font-weight:600;
                      letter-spacing:0.08em;color:rgba(255,255,255,0.6);
                      text-transform:uppercase;">
              Уведомление с сайта
            </p>
            <h1 style="margin:0;font-size:20px;font-weight:800;color:#ffffff;
                       line-height:1.2;">
              Новая заявка
            </h1>
            <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.75);">
              {$siteEsc}
            </p>
          </td>
        </tr>

        <!-- Акцентная полоска -->
        <tr>
          <td style="height:4px;
                     background:linear-gradient(90deg,#00B2A9,#009990);"></td>
        </tr>

        <!-- Таблица данных -->
        <tr>
          <td style="padding:24px 16px 8px;">
            <table width="100%" cellpadding="0" cellspacing="0"
                   style="border-collapse:collapse;border-radius:10px;
                          overflow:hidden;border:1px solid #e2e8f0;">
              {$rows}
            </table>
          </td>
        </tr>

        <!-- CTA -->
        <tr>
          <td style="padding:20px 32px 28px;text-align:center;">
            <a href="tel:+79683921318"
               style="display:inline-block;padding:12px 28px;
                      background:linear-gradient(135deg,#00B2A9,#009990);
                      color:#ffffff;font-size:14px;font-weight:700;
                      border-radius:10px;text-decoration:none;
                      box-shadow:0 4px 12px rgba(0,178,169,0.35);">
              Позвонить клиенту
            </a>
          </td>
        </tr>

        <!-- Футер -->
        <tr>
          <td style="background:#f8fafc;border-top:1px solid #e2e8f0;
                     padding:16px 32px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.5;">
              Письмо отправлено автоматически с сайта
              <a href="https://ate-clinic.ru"
                 style="color:#00B2A9;text-decoration:none;font-weight:600;">
                ate-clinic.ru
              </a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>

</body>
</html>
HTML;
}