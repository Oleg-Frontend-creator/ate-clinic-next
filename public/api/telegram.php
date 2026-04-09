    <?php
    // telegram.php

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: POST');
    header('Access-Control-Allow-Headers: Content-Type');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        exit(0);
    }

    $BOT_TOKEN = '8672930869:AAHIIn-rlKfQNI3DiAk0arPTiLjF39ZzAVU';
    $CHAT_ID   = '-5176211015';

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
        exit;
    }

    $body = json_decode(file_get_contents('php://input'), true);

    if (empty($body['text'])) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'No text provided']);
        exit;
    }

    $response = file_get_contents("https://api.telegram.org/bot{$BOT_TOKEN}/sendMessage", false, stream_context_create([
        'http' => [
            'method'  => 'POST',
            'header'  => 'Content-Type: application/json',
            'content' => json_encode([
                'chat_id'    => $CHAT_ID,
                'text'       => $body['text'],
                'parse_mode' => 'Markdown',
            ]),
        ],
    ]));

    if ($response === false) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'Telegram API error']);
        exit;
    }

    echo json_encode(['ok' => true]);