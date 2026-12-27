<?php
declare(strict_types=1);

/**
 * Xianyang Huaxing — lightweight website RFQ endpoint.
 * Accepts JSON POST from the homepage/contact forms, validates it, and sends
 * a plain-text quotation request to sales@hx-ohm.com with the buyer as Reply-To.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function clean_text($value, int $limit): string
{
    $value = is_string($value) ? $value : '';
    $value = trim(str_replace(["\r", "\0"], '', $value));
    if ($value === '') {
        return '';
    }
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit, 'UTF-8');
    }
    return substr($value, 0, $limit);
}

function clean_header($value, int $limit): string
{
    $value = clean_text($value, $limit);
    return trim(str_replace(["\r", "\n"], ' ', $value));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
}

$raw = file_get_contents('php://input');
$data = [];
if (is_string($raw) && $raw !== '') {
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}
if (!$data && !empty($_POST)) {
    $data = $_POST;
}

// Honeypot: real users never fill this hidden field. Pretend success to bots.
$website = clean_text($data['website'] ?? '', 200);
if ($website !== '') {
    respond(200, ['ok' => true, 'message' => 'Received.']);
}

$name = clean_header($data['name'] ?? '', 120);
$company = clean_header($data['company'] ?? '', 160);
$email = clean_header($data['email'] ?? '', 190);
$country = clean_header($data['country'] ?? ($data['region'] ?? ''), 120);
$contact = clean_header($data['contact'] ?? '', 160);
$product = clean_header($data['product'] ?? ($data['series'] ?? ''), 160);
$quantity = clean_header($data['quantity'] ?? '', 120);
$message = clean_text($data['message'] ?? ($data['specs'] ?? ($data['requirements'] ?? '')), 8000);
$language = clean_header($data['language'] ?? '', 24);

if ($name === '') {
    respond(422, ['ok' => false, 'message' => 'Please provide your name.']);
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'message' => 'Please provide a valid email address.']);
}
if ($message === '') {
    respond(422, ['ok' => false, 'message' => 'Please provide your technical requirement.']);
}
if (preg_match('/[\r\n]/', $name . $company . $email . $country . $contact . $product . $quantity)) {
    respond(422, ['ok' => false, 'message' => 'Invalid characters in form fields.']);
}

$subject = 'Website RFQ — ' . ($company !== '' ? $company : $name);
$body = implode("\n", [
    'New resistor quotation request from hx-ohm.com',
    '',
    'Language: ' . ($language !== '' ? $language : 'unknown'),
    'Name: ' . $name,
    'Company: ' . ($company !== '' ? $company : '-'),
    'Email: ' . $email,
    'Country / region: ' . ($country !== '' ? $country : '-'),
    'Phone / WeChat: ' . ($contact !== '' ? $contact : '-'),
    'Series / product: ' . ($product !== '' ? $product : '-'),
    'Estimated quantity: ' . ($quantity !== '' ? $quantity : '-'),
    '',
    'Requirements:',
    $message,
    '',
    '---',
    'Submitted via: ' . (($_SERVER['HTTP_REFERER'] ?? '') ?: 'hx-ohm.com'),
    'Time: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'),
]);

$headers = [
    'From: "Xianyang Huaxing Website" <no-reply@hx-ohm.com>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = @mail(
    'sales@hx-ohm.com',
    $subject,
    $body,
    implode("\r\n", $headers),
    '-fno-reply@hx-ohm.com'
);

if (!$sent) {
    respond(500, ['ok' => false, 'message' => 'The mail service is temporarily unavailable.']);
}

respond(200, ['ok' => true, 'message' => 'Inquiry received.']);
