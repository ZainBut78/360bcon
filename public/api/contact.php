<?php
/**
 * Contact form endpoint for 360bcon.com (Hostinger shared hosting).
 *
 * Receives JSON from the static site, validates and sanitises it, then sends
 * mail using PHP mail(). To use Hostinger SMTP and PHPMailer instead:
 *
 *  1. composer require phpmailer/phpmailer (or upload the PHPMailer files).
 *  2. Replace the mail() block below with:
 *       $mail = new PHPMailer\PHPMailer\PHPMailer(true);
 *       $mail->isSMTP();
 *       $mail->Host       = 'smtp.hostinger.com';
 *       $mail->SMTPAuth   = true;
 *       $mail->Username   = 'no-reply@360bcon.com';
 *       $mail->Password   = 'YOUR_SMTP_PASSWORD';
 *       $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
 *       $mail->Port       = 465;
 *       $mail->setFrom('no-reply@360bcon.com', '360bcon website');
 *       $mail->addAddress('360bconsultants@gmail.com');
 *       $mail->addReplyTo($email, $name);
 *       $mail->Subject = $subject;
 *       $mail->Body    = $body;
 *       $mail->send();
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$allowedOrigin = 'https://360bcon.com';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== $allowedOrigin && $origin !== 'https://www.360bcon.com') {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Origin not allowed.']);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

function clean(string $value, int $max = 2000): string
{
    $value = trim(strip_tags($value));
    $value = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value);
    return mb_substr($value, 0, $max);
}

$name    = clean((string)($data['name'] ?? ''), 120);
$email   = clean((string)($data['email'] ?? ''), 180);
$phone   = clean((string)($data['phone'] ?? ''), 60);
$company = clean((string)($data['company'] ?? ''), 160);
$service = clean((string)($data['service'] ?? ''), 160);
$budget  = clean((string)($data['budget'] ?? ''), 80);
$message = trim(strip_tags((string)($data['message'] ?? '')));
$message = mb_substr($message, 0, 5000);
$honeypot = (string)($data['website'] ?? '');
$ts = (int)($data['ts'] ?? 0);

if ($honeypot !== '') {
    // Pretend success so bots do not retry.
    echo json_encode(['ok' => true]);
    exit;
}

$errors = [];
if ($name === '' || mb_strlen($name) < 2) {
    $errors[] = 'Please enter your name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}
if (mb_strlen(preg_replace('/[^0-9]/', '', $phone)) < 7) {
    $errors[] = 'Please enter a valid phone or WhatsApp number.';
}
if ($service === '') {
    $errors[] = 'Please select a service.';
}
if (mb_strlen($message) < 10) {
    $errors[] = 'Please add a little more detail to your message.';
}

// Time-based spam check: form must take at least 2 seconds and not be stale.
$now = (int)round(microtime(true) * 1000);
if ($ts > 0 && ($now - $ts) < 2000) {
    $errors[] = 'Please take a moment to complete the form.';
}
if ($ts > 0 && ($now - $ts) > 86400000) {
    $errors[] = 'This form expired. Please reload the page and try again.';
}

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => implode(' ', $errors)]);
    exit;
}

// Basic rate limiting: max 4 submissions per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateDir = sys_get_temp_dir() . '/360bc-rate';
if (!is_dir($rateDir)) {
    @mkdir($rateDir, 0700, true);
}
$rateFile = $rateDir . '/' . hash('sha256', $ip) . '.json';
$bucket = ['count' => 0, 'start' => time()];
if (is_file($rateFile)) {
    $saved = json_decode((string)file_get_contents($rateFile), true);
    if (is_array($saved) && isset($saved['count'], $saved['start'])) {
        $bucket = $saved;
    }
}
if (time() - (int)$bucket['start'] > 3600) {
    $bucket = ['count' => 0, 'start' => time()];
}
$bucket['count'] = (int)$bucket['count'] + 1;
@file_put_contents($rateFile, json_encode($bucket), LOCK_EX);

if ((int)$bucket['count'] > 4) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Too many messages. Please try again later or contact us on WhatsApp.']);
    exit;
}

$to = '360bconsultants@gmail.com';
$subject = 'Website enquiry: ' . ($service !== '' ? $service : 'General') . ' — ' . $name;

$body = "New enquiry from 360bcon.com\n\n";
$body .= "Name: {$name}\n";
$body .= "Email: {$email}\n";
$body .= "Phone / WhatsApp: {$phone}\n";
$body .= "Company: " . ($company !== '' ? $company : '—') . "\n";
$body .= "Service: " . ($service !== '' ? $service : '—') . "\n";
$body .= "Budget: " . ($budget !== '' ? $budget : '—') . "\n";
$body .= "IP: {$ip}\n";
$body .= "Time: " . gmdate('Y-m-d H:i:s') . " UTC\n\n";
$body .= "Message:\n{$message}\n";

$headers = [];
$headers[] = 'From: 360bcon Website <no-reply@360bcon.com>';
$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'The message could not be sent right now. Please try WhatsApp or email.']);
    exit;
}

echo json_encode(['ok' => true]);
