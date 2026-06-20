import type { Module } from '../../types'

export const fundamentalsModule: Module = {
  id: 'fundamentals',
  slug: 'fundamentals',
  title: 'PHP Fundamentals',
  description: 'Core syntax, types, control flow, arrays, strings, and functions — the foundation for everything else.',
  icon: '📘',
  lessons: [
    {
      id: 'intro-setup',
      slug: 'intro-setup',
      title: 'Introduction & Environment Setup',
      summary: 'What PHP is, how it runs, and setting up your dev environment.',
      duration: '15 min',
      content: `
        <p><strong>PHP</strong> (PHP: Hypertext Preprocessor) is a server-side scripting language designed for web development. Unlike JavaScript in the browser, PHP runs on the server and generates HTML/JSON sent to clients.</p>
        <p>For Yii REST APIs, PHP handles routing, business logic, database access, and JSON responses.</p>
        <h3>Installing PHP</h3>
        <p>Install PHP 8.2+ (Yii 2 requires PHP 7.4+, Yii 3 recommends 8.1+):</p>
        <ul>
          <li><strong>macOS:</strong> <code>brew install php composer</code></li>
          <li><strong>Windows:</strong> Use <a href="https://windows.php.net/download/" target="_blank">windows.php.net</a> or Laragon/XAMPP</li>
          <li><strong>Linux:</strong> <code>sudo apt install php php-cli php-mbstring php-xml php-mysql composer</code></li>
        </ul>
        <h3>Your First PHP File</h3>
        <p>PHP code lives inside <code>&lt;?php ... ?&gt;</code> tags. Every statement ends with a semicolon. Files typically use the <code>.php</code> extension.</p>
        <h3>Running PHP</h3>
        <ul>
          <li><strong>CLI:</strong> <code>php script.php</code> — great for learning and scripts</li>
          <li><strong>Built-in server:</strong> <code>php -S localhost:8080</code> — quick local dev</li>
          <li><strong>Production:</strong> Apache/Nginx + PHP-FPM</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Hello World',
          filename: 'hello.php',
          code: `<?php

declare(strict_types=1);

echo "Hello, PHP!\\n";

$name = "Developer";
echo "Welcome, {$name}!\\n";`,
          output: 'Hello, PHP!\nWelcome, Developer!',
        },
        {
          title: 'Check your PHP version',
          code: `<?php

echo "PHP version: " . PHP_VERSION . "\\n";
echo "Extensions loaded: " . count(get_loaded_extensions()) . "\\n";`,
        },
      ],
      keyTakeaways: [
        'PHP runs on the server, not in the browser',
        'Use PHP 8.2+ for modern features and Yii development',
        'Install Composer alongside PHP — Yii depends on it',
        'Every statement ends with a semicolon',
      ],
      yiiRelevance: 'Yii is a PHP framework — you need PHP and Composer installed before creating a Yii project with `composer create-project yiisoft/yii2-app-basic`.',
      quiz: [
        {
          id: 'q1',
          question: 'Where does PHP code execute?',
          options: [
            { id: 'a', text: 'In the user\'s browser' },
            { id: 'b', text: 'On the web server' },
            { id: 'c', text: 'In a database' },
            { id: 'd', text: 'In Composer' },
          ],
          correctOptionId: 'b',
          explanation: 'PHP is a server-side language. The browser only receives the output (HTML, JSON, etc.).',
        },
        {
          id: 'q2',
          question: 'What tool manages PHP dependencies (like Yii itself)?',
          options: [
            { id: 'a', text: 'npm' },
            { id: 'b', text: 'Composer' },
            { id: 'c', text: 'pip' },
            { id: 'd', text: 'Gradle' },
          ],
          correctOptionId: 'b',
          explanation: 'Composer is PHP\'s dependency manager. Yii is installed via Composer.',
        },
      ],
    },
    {
      id: 'variables-types',
      slug: 'variables-types',
      title: 'Variables & Data Types',
      summary: 'Scalars, type juggling, strict types, and null handling.',
      duration: '20 min',
      content: `
        <p>PHP variables start with <code>$</code> and are dynamically typed by default. PHP 8+ has excellent type support — essential for robust APIs.</p>
        <h3>Scalar Types</h3>
        <ul>
          <li><code>string</code> — text: <code>"hello"</code> or <code>'hello'</code></li>
          <li><code>int</code> — integers: <code>42</code>, <code>-7</code></li>
          <li><code>float</code> — decimals: <code>3.14</code></li>
          <li><code>bool</code> — <code>true</code> or <code>false</code></li>
        </ul>
        <h3>Compound Types</h3>
        <ul>
          <li><code>array</code> — ordered map of values</li>
          <li><code>object</code> — instances of classes</li>
        </ul>
        <h3>Special Types</h3>
        <ul>
          <li><code>null</code> — represents no value</li>
          <li><code>resource</code> — external references (file handles, DB connections)</li>
        </ul>
        <h3>Strict Types</h3>
        <p>Add <code>declare(strict_types=1);</code> at the top of files to prevent silent type coercion. Yii REST APIs benefit greatly from strict typing.</p>
        <h3>Type Checking</h3>
        <p>Use <code>is_string()</code>, <code>is_int()</code>, <code>is_array()</code>, etc. For API input validation, you'll also use Yii's validation rules.</p>
      `,
      codeExamples: [
        {
          title: 'Basic variables and types',
          code: `<?php

declare(strict_types=1);

$title = "My API";           // string
$version = 2;                // int
$isActive = true;            // bool
$price = 19.99;              // float
$tags = ["php", "yii", "api"]; // array

var_dump($title, $version, $isActive);`,
        },
        {
          title: 'Nullable types and defaults',
          code: `<?php

declare(strict_types=1);

function greet(?string $name = null): string
{
    return $name === null ? "Hello, Guest!" : "Hello, {$name}!";
}

echo greet() . "\\n";        // Hello, Guest!
echo greet("Alice") . "\\n";   // Hello, Alice!`,
        },
        {
          title: 'Union types (PHP 8+)',
          code: `<?php

declare(strict_types=1);

function parseId(int|string $id): int
{
    return is_string($id) ? (int) $id : $id;
}

echo parseId("42") . "\\n";  // 42
echo parseId(42) . "\\n";    // 42`,
        },
      ],
      keyTakeaways: [
        'Variables always start with $',
        'Use declare(strict_types=1) in API code',
        'PHP 8 supports union types (int|string) and nullable types (?string)',
        'Use var_dump() or print_r() for debugging',
      ],
      yiiRelevance: 'Yii models use typed properties and return types. ActiveRecord attributes map to PHP types, and strict typing catches bugs early in REST endpoints.',
      quiz: [
        {
          id: 'q1',
          question: 'What does declare(strict_types=1) do?',
          options: [
            { id: 'a', text: 'Enables PHP strict mode for syntax errors' },
            { id: 'b', text: 'Prevents automatic type coercion in function calls' },
            { id: 'c', text: 'Requires all variables to be typed' },
            { id: 'd', text: 'Turns on Yii debug mode' },
          ],
          correctOptionId: 'b',
          explanation: 'strict_types=1 prevents PHP from silently converting types when passing arguments to typed functions.',
        },
        {
          id: 'q2',
          question: 'Which represents a value that may be a string or null?',
          options: [
            { id: 'a', text: 'string|null' },
            { id: 'b', text: '?string' },
            { id: 'c', text: 'Both A and B' },
            { id: 'd', text: 'nullable string' },
          ],
          correctOptionId: 'c',
          explanation: 'Both ?string and string|null are valid nullable type syntax in PHP 8.',
        },
      ],
    },
    {
      id: 'control-flow',
      slug: 'control-flow',
      title: 'Operators & Control Flow',
      summary: 'Conditionals, loops, match expressions, and logical operators.',
      duration: '20 min',
      content: `
        <p>Control flow directs program execution based on conditions — critical for validating API requests and processing data.</p>
        <h3>Comparison Operators</h3>
        <p><code>==</code> (loose), <code>===</code> (strict), <code>!=</code>, <code>!==</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code></p>
        <p><strong>Always use <code>===</code> in API code</strong> — loose comparison causes subtle bugs (<code>0 == "foo"</code> is true!).</p>
        <h3>Conditionals</h3>
        <p><code>if / elseif / else</code> for branching. PHP 8 introduced <code>match</code> — a cleaner alternative to switch for returning values.</p>
        <h3>Loops</h3>
        <ul>
          <li><code>for</code> — known iteration count</li>
          <li><code>foreach</code> — iterate arrays and objects (most common)</li>
          <li><code>while / do-while</code> — condition-based loops</li>
        </ul>
        <h3>Null Coalescing</h3>
        <p><code>??</code> returns the left operand if set and not null, otherwise the right. Essential for handling optional API parameters.</p>
      `,
      codeExamples: [
        {
          title: 'if/elseif/else and strict comparison',
          code: `<?php

declare(strict_types=1);

$status = 404;

if ($status === 200) {
    echo "OK\\n";
} elseif ($status === 404) {
    echo "Not Found\\n";
} else {
    echo "Other\\n";
}`,
          output: 'Not Found',
        },
        {
          title: 'match expression (PHP 8+)',
          code: `<?php

declare(strict_types=1);

function httpMessage(int $code): string
{
    return match ($code) {
        200 => 'OK',
        201 => 'Created',
        400 => 'Bad Request',
        401 => 'Unauthorized',
        404 => 'Not Found',
        500 => 'Internal Server Error',
        default => 'Unknown',
    };
}

echo httpMessage(201) . "\\n"; // Created`,
        },
        {
          title: 'foreach and null coalescing',
          code: `<?php

declare(strict_types=1);

$filters = ['status' => 'active', 'limit' => 10];

foreach ($filters as $key => $value) {
    echo "{$key}: {$value}\\n";
}

$page = $filters['page'] ?? 1;       // default to 1
$sort = $filters['sort'] ?? 'created_at';

echo "Page: {$page}, Sort: {$sort}\\n";`,
        },
      ],
      keyTakeaways: [
        'Use === for comparisons, not ==',
        'match is preferred over switch when returning values',
        'foreach is the primary loop for arrays',
        'Use ?? for default values on optional parameters',
      ],
      yiiRelevance: 'REST controllers use match/switch for HTTP status codes. Filters iterate query params with foreach. Null coalescing handles optional ?page= and ?sort= query strings.',
      quiz: [
        {
          id: 'q1',
          question: 'What is the output of: var_dump(0 === "0");',
          options: [
            { id: 'a', text: 'bool(true)' },
            { id: 'b', text: 'bool(false)' },
            { id: 'c', text: 'int(0)' },
            { id: 'd', text: 'string(1)' },
          ],
          correctOptionId: 'b',
          explanation: '=== checks both value AND type. 0 (int) is not identical to "0" (string).',
        },
        {
          id: 'q2',
          question: 'What does $page = $_GET["page"] ?? 1; do when "page" is not set?',
          options: [
            { id: 'a', text: 'Throws an error' },
            { id: 'b', text: 'Sets $page to null' },
            { id: 'c', text: 'Sets $page to 1' },
            { id: 'd', text: 'Sets $page to 0' },
          ],
          correctOptionId: 'c',
          explanation: 'The null coalescing operator ?? returns the right side when the left is not set or is null.',
        },
      ],
    },
    {
      id: 'arrays',
      slug: 'arrays',
      title: 'Arrays — Indexed, Associative & Multidimensional',
      summary: 'PHP arrays as lists and maps, plus essential array functions.',
      duration: '25 min',
      content: `
        <p>PHP arrays are ordered maps — they can behave as lists (indexed) or dictionaries (associative). REST APIs constantly work with arrays: request bodies, query params, and JSON responses.</p>
        <h3>Creating Arrays</h3>
        <ul>
          <li>Indexed: <code>[1, 2, 3]</code> or <code>array(1, 2, 3)</code></li>
          <li>Associative: <code>['name' => 'Alice', 'age' => 30]</code></li>
        </ul>
        <h3>Essential Functions</h3>
        <ul>
          <li><code>count($arr)</code> — number of elements</li>
          <li><code>array_map($fn, $arr)</code> — transform each element</li>
          <li><code>array_filter($arr, $fn)</code> — filter elements</li>
          <li><code>array_merge($a, $b)</code> — combine arrays</li>
          <li><code>in_array($needle, $haystack, true)</code> — check membership (use strict!)</li>
          <li><code>array_key_exists($key, $arr)</code> — check key exists</li>
        </ul>
        <h3>Spread Operator</h3>
        <p>PHP 7.4+ supports <code>...</code> for unpacking arrays into function arguments or merging.</p>
      `,
      codeExamples: [
        {
          title: 'Indexed and associative arrays',
          code: `<?php

declare(strict_types=1);

$methods = ['GET', 'POST', 'PUT', 'DELETE'];

$user = [
    'id' => 1,
    'name' => 'Alice',
    'email' => 'alice@example.com',
    'roles' => ['admin', 'editor'],
];

echo $methods[0] . "\\n";       // GET
echo $user['name'] . "\\n";     // Alice
echo $user['roles'][1] . "\\n"; // editor`,
        },
        {
          title: 'array_map and array_filter',
          code: `<?php

declare(strict_types=1);

$prices = [10, 25, 30, 45];

$discounted = array_map(fn(int $p): int => (int) ($p * 0.9), $prices);

$expensive = array_filter($prices, fn(int $p): bool => $p >= 30);

print_r($discounted);  // [9, 22, 27, 40]
print_r(array_values($expensive)); // [30, 45]`,
        },
        {
          title: 'Building a JSON-ready response array',
          code: `<?php

declare(strict_types=1);

$users = [
    ['id' => 1, 'name' => 'Alice'],
    ['id' => 2, 'name' => 'Bob'],
];

$response = [
    'success' => true,
    'data' => $users,
    'meta' => [
        'total' => count($users),
        'page' => 1,
    ],
];

echo json_encode($response, JSON_PRETTY_PRINT);`,
        },
      ],
      keyTakeaways: [
        'PHP arrays are ordered maps — both lists and dictionaries',
        'Use array_map/filter for transforming API data',
        'Build response structures as associative arrays before json_encode',
        'Always use strict mode in in_array (third param true)',
      ],
      yiiRelevance: 'Yii REST serializers convert ActiveRecord models to arrays. Query results, pagination meta, and error responses are all array structures passed to JSON formatters.',
      quiz: [
        {
          id: 'q1',
          question: 'How do you access the value for key "email" in $user?',
          options: [
            { id: 'a', text: '$user->email' },
            { id: 'b', text: '$user["email"]' },
            { id: 'c', text: '$user.email' },
            { id: 'd', text: 'email($user)' },
          ],
          correctOptionId: 'b',
          explanation: 'Array values are accessed with square bracket notation: $array["key"]. Arrow syntax is for objects.',
        },
      ],
    },
    {
      id: 'strings',
      slug: 'strings',
      title: 'Strings & String Functions',
      summary: 'Interpolation, heredoc, and functions for manipulating text in APIs.',
      duration: '15 min',
      content: `
        <p>Strings appear everywhere in APIs: URLs, JSON payloads, validation messages, and SQL queries (via prepared statements).</p>
        <h3>String Syntax</h3>
        <ul>
          <li>Single quotes <code>'text'</code> — literal, no variable interpolation</li>
          <li>Double quotes <code>"Hello, {$name}"</code> — variables are interpolated</li>
          <li>Heredoc/Nowdoc — multi-line strings</li>
        </ul>
        <h3>Key Functions</h3>
        <ul>
          <li><code>strlen($s)</code>, <code>trim($s)</code>, <code>strtolower($s)</code></li>
          <li><code>explode($sep, $s)</code> / <code>implode($sep, $arr)</code></li>
          <li><code>str_contains($s, $needle)</code> — PHP 8+</li>
          <li><code>sprintf("Hello, %s", $name)</code> — formatted strings</li>
          <li><code>htmlspecialchars($s)</code> — escape HTML (less relevant for JSON APIs)</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Interpolation and useful functions',
          code: `<?php

declare(strict_types=1);

$endpoint = '/api/v1/users';
$query = 'page=1&limit=10';

$url = "https://example.com{$endpoint}?{$query}";
echo $url . "\\n";

$tags = 'php,yii,rest,api';
$tagArray = explode(',', $tags);
echo implode(' | ', $tagArray) . "\\n";

$email = '  ALICE@EXAMPLE.COM  ';
echo strtolower(trim($email)) . "\\n";`,
        },
        {
          title: 'Parsing Authorization header',
          code: `<?php

declare(strict_types=1);

$header = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';

if (str_starts_with($header, 'Bearer ')) {
    $token = substr($header, 7);
    echo "Token: {$token}\\n";
}`,
        },
      ],
      keyTakeaways: [
        'Use double quotes for variable interpolation',
        'explode/implode convert between strings and arrays',
        'str_starts_with/str_contains are PHP 8+ helpers',
        'Always trim user input before validation',
      ],
      yiiRelevance: 'Yii uses strings for route patterns, validation error messages, and HTTP header parsing. Bearer token extraction in auth filters relies on string functions.',
      quiz: [
        {
          id: 'q1',
          question: 'Which function splits a comma-separated string into an array?',
          options: [
            { id: 'a', text: 'split()' },
            { id: 'b', text: 'explode()' },
            { id: 'c', text: 'array_split()' },
            { id: 'd', text: 'str_split()' },
          ],
          correctOptionId: 'b',
          explanation: 'explode(",", $string) splits a string by delimiter into an array.',
        },
      ],
    },
    {
      id: 'functions',
      slug: 'functions',
      title: 'Functions & Closures',
      summary: 'Defining functions, type hints, arrow functions, and callbacks.',
      duration: '20 min',
      content: `
        <p>Functions organize reusable logic. Yii controllers, services, and helpers are all built from functions and methods.</p>
        <h3>Function Syntax</h3>
        <p>Define with typed parameters and return types. PHP 7.4+ supports arrow functions for short closures.</p>
        <h3>Important Concepts</h3>
        <ul>
          <li><strong>Default parameters</strong> — must come after required ones</li>
          <li><strong>Variadic</strong> — <code>function sum(int ...$nums)</code></li>
          <li><strong>Named arguments</strong> — PHP 8: <code>createUser(name: "Alice")</code></li>
          <li><strong>Closures</strong> — anonymous functions, can capture variables with <code>use</code></li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Typed functions with defaults',
          code: `<?php

declare(strict_types=1);

function paginate(array $items, int $page = 1, int $perPage = 15): array
{
    $offset = ($page - 1) * $perPage;
    return array_slice($items, $offset, $perPage);
}

$all = range(1, 100);
$page1 = paginate($all, page: 1, perPage: 10);
print_r($page1); // [1..10]`,
        },
        {
          title: 'Arrow functions and callbacks',
          code: `<?php

declare(strict_types=1);

$users = [
    ['name' => 'Alice', 'active' => true],
    ['name' => 'Bob', 'active' => false],
];

$activeNames = array_map(
    fn(array $u): string => $u['name'],
    array_filter($users, fn(array $u): bool => $u['active'])
);

print_r($activeNames); // ['Alice']`,
        },
      ],
      keyTakeaways: [
        'Always type hint parameters and return values',
        'Arrow functions (fn) are concise for simple callbacks',
        'Named arguments improve readability for functions with many params',
        'Variadic ...$args collects unlimited arguments',
      ],
      yiiRelevance: 'Yii behaviors and event handlers use closures. Service classes expose typed methods. Array callbacks power collection transformations in REST serializers.',
      quiz: [
        {
          id: 'q1',
          question: 'What is the syntax for a short anonymous function in PHP 7.4+?',
          options: [
            { id: 'a', text: 'lambda($x) => $x * 2' },
            { id: 'b', text: 'fn($x) => $x * 2' },
            { id: 'c', text: '($x) -> $x * 2' },
            { id: 'd', text: 'function($x) = $x * 2' },
          ],
          correctOptionId: 'b',
          explanation: 'Arrow functions use fn(params) => expression syntax.',
        },
      ],
    },
  ],
}
