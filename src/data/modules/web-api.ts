import type { Module } from '../../types'

export const webApiModule: Module = {
  id: 'web-api',
  slug: 'web-api',
  title: 'PHP for Web & APIs',
  description: 'Superglobals, JSON, exceptions, type declarations, Composer, and PDO.',
  icon: '🌐',
  lessons: [
    {
      id: 'superglobals',
      slug: 'superglobals',
      title: 'Superglobals & HTTP Basics',
      summary: '$_GET, $_POST, $_SERVER, $_REQUEST, and reading HTTP input.',
      duration: '20 min',
      content: `
        <p>Superglobals are built-in arrays available everywhere in PHP. They carry HTTP request data — though in Yii you'll mostly use the Request component instead of raw superglobals.</p>
        <h3>Key Superglobals</h3>
        <ul>
          <li><code>$_GET</code> — URL query parameters (?page=1)</li>
          <li><code>$_POST</code> — form POST body (application/x-www-form-urlencoded)</li>
          <li><code>$_SERVER</code> — server/request metadata (REQUEST_METHOD, HTTP_AUTHORIZATION)</li>
          <li><code>$_FILES</code> — uploaded files</li>
          <li><code>$_COOKIE</code> — cookies</li>
          <li><code>$_SESSION</code> — session data</li>
        </ul>
        <h3>Reading JSON Body</h3>
        <p>REST APIs receive JSON in the request body, not $_POST. Read with <code>file_get_contents('php://input')</code> and decode with <code>json_decode()</code>.</p>
      `,
      codeExamples: [
        {
          title: 'Reading query params and method',
          code: `<?php

declare(strict_types=1);

$page = (int) ($_GET['page'] ?? 1);
$limit = min((int) ($_GET['limit'] ?? 20), 100);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

echo "Method: {$method}, Page: {$page}, Limit: {$limit}\\n";`,
        },
        {
          title: 'Reading JSON request body',
          code: `<?php

declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON']);
        exit;
    }

    $name = $data['name'] ?? null;
    echo json_encode(['received' => $name]);
}`,
        },
      ],
      keyTakeaways: [
        '$_GET for query strings, php://input for JSON bodies',
        'Always validate and sanitize input',
        'Yii wraps superglobals in yii\\web\\Request — cleaner API',
        'Check REQUEST_METHOD before processing',
      ],
      yiiRelevance: 'Yii\\web\\Request provides get(), post(), getBodyParams(), getHeaders(). You rarely touch superglobals directly in Yii REST apps.',
      quiz: [
        {
          id: 'q1',
          question: 'How do you read a JSON POST body in plain PHP?',
          options: [
            { id: 'a', text: '$_POST automatically parses JSON' },
            { id: 'b', text: 'file_get_contents("php://input") then json_decode()' },
            { id: 'c', text: '$_JSON' },
            { id: 'd', text: 'read_json()' },
          ],
          correctOptionId: 'b',
          explanation: 'JSON bodies are raw input — read php://input and decode manually. Yii Request does this for you.',
        },
      ],
    },
    {
      id: 'json',
      slug: 'json',
      title: 'Working with JSON',
      summary: 'json_encode, json_decode, and building API responses.',
      duration: '15 min',
      content: `
        <p>JSON is the lingua franca of REST APIs. PHP has built-in JSON support.</p>
        <h3>Encoding (PHP → JSON)</h3>
        <p><code>json_encode($data, JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR)</code></p>
        <h3>Decoding (JSON → PHP)</h3>
        <p><code>json_decode($json, true)</code> — second param <code>true</code> returns associative array instead of object.</p>
        <h3>Setting Response Headers</h3>
        <p><code>header('Content-Type: application/json');</code> before output.</p>
      `,
      codeExamples: [
        {
          title: 'API response helper',
          code: `<?php

declare(strict_types=1);

function sendJson(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
    exit;
}

sendJson([
    'success' => true,
    'data' => ['id' => 1, 'name' => 'Alice'],
], 200);`,
        },
        {
          title: 'Decoding with error handling',
          code: `<?php

declare(strict_types=1);

function parseJson(string $input): array
{
    try {
        $data = json_decode($input, true, 512, JSON_THROW_ON_ERROR);
        if (!is_array($data)) {
            throw new JsonException('Expected JSON object');
        }
        return $data;
    } catch (JsonException $e) {
        throw new InvalidArgumentException('Invalid JSON: ' . $e->getMessage());
    }
}`,
        },
      ],
      keyTakeaways: [
        'Use JSON_THROW_ON_ERROR for safer encoding/decoding',
        'Always set Content-Type: application/json for API responses',
        'json_decode($json, true) returns arrays — preferred for APIs',
        'Use JSON_UNESCAPED_UNICODE for international text',
      ],
      yiiRelevance: 'Yii REST controllers automatically serialize responses to JSON. You return arrays or ActiveRecord models; Yii handles encoding and headers.',
      quiz: [
        {
          id: 'q1',
          question: 'What does json_decode($json, true) return?',
          options: [
            { id: 'a', text: 'A stdClass object' },
            { id: 'b', text: 'An associative array' },
            { id: 'c', text: 'A JSON string' },
            { id: 'd', text: 'null always' },
          ],
          correctOptionId: 'b',
          explanation: 'The second parameter true tells json_decode to return associative arrays instead of objects.',
        },
      ],
    },
    {
      id: 'exceptions',
      slug: 'exceptions',
      title: 'Exceptions & Error Handling',
      summary: 'try/catch, throwing exceptions, custom exceptions, and HTTP error mapping.',
      duration: '20 min',
      content: `
        <p>Exceptions handle errors gracefully. REST APIs map exceptions to HTTP status codes (404, 422, 500).</p>
        <h3>try / catch / finally</h3>
        <p>Wrap risky code in try. Catch specific exception types. finally runs regardless.</p>
        <h3>Throwing Exceptions</h3>
        <p><code>throw new Exception('message');</code> — use specific types: InvalidArgumentException, RuntimeException, or custom ones.</p>
        <h3>API Error Pattern</h3>
        <p>Return structured error JSON with appropriate status codes instead of exposing stack traces in production.</p>
      `,
      codeExamples: [
        {
          title: 'Custom API exception',
          code: `<?php

declare(strict_types=1);

class ApiException extends Exception
{
    public function __construct(
        string $message,
        public readonly int $statusCode = 400,
        public readonly array $errors = [],
    ) {
        parent::__construct($message);
    }
}

function findUser(int $id): array
{
    if ($id <= 0) {
        throw new ApiException('Invalid user ID', 400);
    }
    // simulate not found
    throw new ApiException('User not found', 404);
}

try {
    findUser(-1);
} catch (ApiException $e) {
    http_response_code($e->statusCode);
    echo json_encode(['error' => $e->getMessage(), 'errors' => $e->errors]);
}`,
        },
      ],
      keyTakeaways: [
        'Catch specific exception types, not generic Exception',
        'Map exceptions to HTTP status codes in APIs',
        'Never expose stack traces in production APIs',
        'Use custom exceptions for domain-specific errors',
      ],
      yiiRelevance: 'Yii throws NotFoundHttpException (404), BadRequestHttpException (400), UnauthorizedHttpException (401). The error handler converts these to JSON in REST mode.',
      quiz: [
        {
          id: 'q1',
          question: 'Which Yii exception produces a 404 response?',
          options: [
            { id: 'a', text: 'BadRequestHttpException' },
            { id: 'b', text: 'NotFoundHttpException' },
            { id: 'c', text: 'UnauthorizedHttpException' },
            { id: 'd', text: 'ValidationException' },
          ],
          correctOptionId: 'b',
          explanation: 'NotFoundHttpException maps to HTTP 404 Not Found.',
        },
      ],
    },
    {
      id: 'composer',
      slug: 'composer',
      title: 'Composer & PSR Standards',
      summary: 'Dependency management, autoloading, and key PSR standards for APIs.',
      duration: '20 min',
      content: `
        <p>Composer is PHP's package manager. Yii itself is installed via Composer.</p>
        <h3>Essential Commands</h3>
        <ul>
          <li><code>composer init</code> — create composer.json</li>
          <li><code>composer require yiisoft/yii2</code> — add dependency</li>
          <li><code>composer install</code> — install from lock file</li>
          <li><code>composer update</code> — update dependencies</li>
          <li><code>composer dump-autoload</code> — regenerate autoloader</li>
        </ul>
        <h3>Key PSR Standards</h3>
        <ul>
          <li><strong>PSR-4</strong> — autoloading (namespace → directory)</li>
          <li><strong>PSR-12</strong> — coding style</li>
          <li><strong>PSR-7</strong> — HTTP message interfaces</li>
          <li><strong>PSR-15</strong> — HTTP middleware</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'composer.json for a Yii-like project',
          filename: 'composer.json',
          code: `{
    "name": "myorg/api",
    "require": {
        "php": ">=8.2",
        "yiisoft/yii2": "~2.0.49"
    },
    "autoload": {
        "psr-4": {
            "app\\\\": "app/"
        }
    },
    "config": {
        "process-timeout": 1800
    }
}`,
        },
      ],
      keyTakeaways: [
        'Never commit vendor/ — run composer install on deploy',
        'composer.lock ensures reproducible builds',
        'PSR-4 autoload maps your app\\ namespace to app/ directory',
        'Yii and all its dependencies live in vendor/',
      ],
      yiiRelevance: 'Every Yii project starts with Composer. yii, yii2-debug, yii2-gii, and REST modules are all Composer packages.',
      quiz: [
        {
          id: 'q1',
          question: 'Which file locks exact dependency versions?',
          options: [
            { id: 'a', text: 'composer.json' },
            { id: 'b', text: 'composer.lock' },
            { id: 'c', text: 'package.json' },
            { id: 'd', text: 'vendor/autoload.php' },
          ],
          correctOptionId: 'b',
          explanation: 'composer.lock records exact versions installed. Commit it to version control.',
        },
      ],
    },
    {
      id: 'pdo-database',
      slug: 'pdo-database',
      title: 'PDO & Database Basics',
      summary: 'Connecting to databases, prepared statements, and CRUD operations.',
      duration: '25 min',
      content: `
        <p>PDO (PHP Data Objects) is PHP's standard database interface. Yii ActiveRecord wraps PDO — understanding PDO helps you debug and write raw queries.</p>
        <h3>Prepared Statements</h3>
        <p><strong>Always use prepared statements</strong> to prevent SQL injection. Never interpolate user input into SQL strings.</p>
        <h3>CRUD with PDO</h3>
        <ul>
          <li>SELECT — fetch(), fetchAll()</li>
          <li>INSERT — lastInsertId()</li>
          <li>UPDATE / DELETE — rowCount()</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'PDO connection and prepared query',
          code: `<?php

declare(strict_types=1);

$pdo = new PDO(
    'mysql:host=localhost;dbname=myapp;charset=utf8mb4',
    'user',
    'password',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

$stmt = $pdo->prepare('SELECT * FROM users WHERE id = :id');
$stmt->execute(['id' => 1]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

print_r($user);`,
        },
        {
          title: 'Insert with prepared statement',
          code: `<?php

declare(strict_types=1);

$stmt = $pdo->prepare(
    'INSERT INTO users (name, email) VALUES (:name, :email)'
);
$stmt->execute(['name' => 'Alice', 'email' => 'alice@example.com']);
$newId = (int) $pdo->lastInsertId();

echo "Created user #{$newId}\\n";`,
        },
      ],
      keyTakeaways: [
        'Always use prepared statements — never string-concatenate SQL',
        'Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION',
        'Use utf8mb4 charset for MySQL',
        'Yii ActiveRecord uses PDO under the hood',
      ],
      yiiRelevance: 'ActiveRecord::find(), save(), and delete() generate PDO queries. Knowing PDO helps when you need Query Builder or raw SQL in Yii.',
      quiz: [
        {
          id: 'q1',
          question: 'Why use prepared statements?',
          options: [
            { id: 'a', text: 'They are faster for all queries' },
            { id: 'b', text: 'They prevent SQL injection' },
            { id: 'c', text: 'They auto-create tables' },
            { id: 'd', text: 'PHP requires them' },
          ],
          correctOptionId: 'b',
          explanation: 'Prepared statements separate SQL structure from data, preventing injection attacks.',
        },
      ],
    },
  ],
}
