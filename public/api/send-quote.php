<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['message' => 'Only POST requests are accepted.']);
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 16384) {
    respond(413, ['message' => 'The submitted form is too large.']);
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false) {
    respond(400, ['message' => 'The form data could not be read.']);
}
if (strlen($rawBody) > 16384) {
    respond(413, ['message' => 'The submitted form is too large.']);
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    respond(400, ['message' => 'The form data could not be read.']);
}

$fieldDefinitions = [
    'name' => ['Name', 100],
    'companyName' => ['Company name', 120],
    'email' => ['Email address', 254],
    'mobile' => ['Mobile number', 30],
    'productRequirement' => ['Product requirement', 2000],
    'quantity' => ['Approximate quantity', 100],
    'budget' => ['Budget', 100],
    'additionalRequirements' => ['Additional requirements', 2000],
];

$values = [];
$errors = [];
foreach ($fieldDefinitions as $key => [$label, $maximumLength]) {
    $rawValue = $data[$key] ?? '';
    if (!is_string($rawValue)) {
        $errors[] = $label . ' must be plain text.';
        $values[$key] = '';
        continue;
    }

    $value = trim(strip_tags($rawValue));
    if (strlen($value) > $maximumLength) {
        $errors[] = $label . ' is too long.';
    }
    $values[$key] = $value;
}

foreach (['name', 'companyName', 'email', 'mobile', 'productRequirement'] as $requiredField) {
    if ($values[$requiredField] === '') {
        $errors[] = $fieldDefinitions[$requiredField][0] . ' is required.';
    }
}

if ($values['email'] !== '' && !filter_var($values['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}

if ($values['mobile'] !== '') {
    $digits = preg_replace('/\D/', '', $values['mobile']);
    if (
        !preg_match('/^[+\d\s()\-]+$/', $values['mobile']) ||
        strlen($digits) < 10 ||
        strlen($digits) > 15
    ) {
        $errors[] = 'Please enter a valid mobile number (10–15 digits).';
    }
}

if ($errors !== []) {
    respond(422, [
        'message' => 'Please check the form details and try again.',
        'errors' => array_values(array_unique($errors)),
    ]);
}

$recipient = '78muzammil95@gmail.com';
$smtpHost = trim((string) (getenv('SMTP_HOST') ?: ''));
$smtpPort = filter_var(getenv('SMTP_PORT') ?: '587', FILTER_VALIDATE_INT);
$smtpUsername = trim((string) (getenv('SMTP_USERNAME') ?: ''));
$smtpPassword = getenv('SMTP_PASSWORD');
$smtpEncryption = strtolower((string) (getenv('SMTP_ENCRYPTION') ?: 'tls'));
$sender = trim((string) (getenv('AF_CREATION_MAIL_FROM') ?: $smtpUsername));

if (
    $smtpHost === '' ||
    $smtpPort === false ||
    $smtpPort < 1 ||
    $smtpPort > 65535 ||
    $smtpUsername === '' ||
    $smtpPassword === false ||
    $smtpPassword === '' ||
    !in_array($smtpEncryption, ['tls', 'ssl'], true)
) {
    respond(503, [
        'message' => 'Email delivery is not configured on the server yet.',
    ]);
}

if (!filter_var($sender, FILTER_VALIDATE_EMAIL)) {
    respond(500, ['message' => 'The email sender is not configured correctly.']);
}

$autoloadFile = dirname(__DIR__, 2) . '/vendor/autoload.php';
if (!is_file($autoloadFile)) {
    respond(500, ['message' => 'The email service is not installed on the server.']);
}
require_once $autoloadFile;

$details = [
    'Name' => $values['name'],
    'Company Name' => $values['companyName'],
    'Email Address' => $values['email'],
    'Mobile Number' => $values['mobile'],
    'Product Requirement' => $values['productRequirement'],
    'Approximate Quantity' => $values['quantity'] !== '' ? $values['quantity'] : 'Not specified',
    'Budget' => $values['budget'] !== '' ? $values['budget'] : 'Not specified',
    'Additional Requirements' => $values['additionalRequirements'] !== ''
        ? $values['additionalRequirements']
        : 'None',
];

$body = "New quote request from the AF Creation website\n\n";
foreach ($details as $label => $value) {
    $body .= $label . ":\n" . $value . "\n\n";
}

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUsername;
    $mail->Password = $smtpPassword;
    $mail->SMTPSecure = $smtpEncryption === 'ssl'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $smtpPort;
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($sender, 'AF Creation');
    $mail->addAddress($recipient);
    $mail->addReplyTo($values['email'], $values['name']);
    $mail->Subject = 'New merchandise enquiry - AF Creation';
    $mail->Body = $body;
    $mail->isHTML(false);
    $mail->send();
} catch (MailException $exception) {
    error_log('Quote email delivery failed: ' . $exception->getMessage());
    respond(502, [
        'message' => 'The email server could not send your request. Please try again later.',
    ]);
}

respond(200, ['message' => 'Your quote request has been sent successfully.']);
