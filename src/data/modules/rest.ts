import type { Module } from '../../types'

export const restModule: Module = {
  id: 'rest',
  slug: 'rest',
  title: 'REST API Concepts',
  description: 'HTTP methods, status codes, REST principles, headers, and authentication patterns.',
  icon: '🔌',
  lessons: [
    {
      id: 'http-methods',
      slug: 'http-methods',
      title: 'HTTP Methods & Status Codes',
      summary: 'GET, POST, PUT, PATCH, DELETE and when to use each status code.',
      duration: '20 min',
      content: `
        <p>REST APIs communicate over HTTP. Each method has semantic meaning — use the right one.</p>
        <h3>HTTP Methods</h3>
        <ul>
          <li><code>GET</code> — retrieve resources (safe, idempotent)</li>
          <li><code>POST</code> — create new resources</li>
          <li><code>PUT</code> — replace entire resource</li>
          <li><code>PATCH</code> — partial update</li>
          <li><code>DELETE</code> — remove resource</li>
        </ul>
        <h3>Common Status Codes</h3>
        <ul>
          <li><code>200 OK</code> — success with body</li>
          <li><code>201 Created</code> — resource created (include Location header)</li>
          <li><code>204 No Content</code> — success, no body (common for DELETE)</li>
          <li><code>400 Bad Request</code> — malformed request</li>
          <li><code>401 Unauthorized</code> — authentication required</li>
          <li><code>403 Forbidden</code> — authenticated but not allowed</li>
          <li><code>404 Not Found</code> — resource doesn't exist</li>
          <li><code>422 Unprocessable Entity</code> — validation failed</li>
          <li><code>500 Internal Server Error</code> — server bug</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'REST endpoint mapping',
          code: `# Users REST API

GET    /api/users          → 200 list all users
GET    /api/users/1        → 200 get user #1
GET    /api/users/1        → 404 if not found
POST   /api/users          → 201 create user
PUT    /api/users/1        → 200 replace user #1
PATCH  /api/users/1        → 200 partial update
DELETE /api/users/1        → 204 delete user #1`,
        },
        {
          title: 'PHP routing by method',
          code: `<?php

declare(strict_types=1);

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

match ("{$method} {$path}") {
    'GET /api/users' => sendJson(['users' => []]),
    'POST /api/users' => sendJson(['id' => 1], 201),
    default => sendJson(['error' => 'Not Found'], 404),
};`,
        },
      ],
      keyTakeaways: [
        'Use nouns for URLs (/users), not verbs (/getUsers)',
        'Return 201 + Location header on resource creation',
        'Use 422 for validation errors with detailed field errors',
        'DELETE typically returns 204 No Content',
      ],
      yiiRelevance: 'Yii REST ActiveController maps HTTP methods to actionIndex, actionView, actionCreate, actionUpdate, actionDelete automatically.',
      quiz: [
        {
          id: 'q1',
          question: 'Which status code should you return after successfully creating a resource?',
          options: [
            { id: 'a', text: '200 OK' },
            { id: 'b', text: '201 Created' },
            { id: 'c', text: '204 No Content' },
            { id: 'd', text: '202 Accepted' },
          ],
          correctOptionId: 'b',
          explanation: '201 Created indicates a new resource was successfully created.',
        },
        {
          id: 'q2',
          question: 'Which HTTP method is idempotent and used for full resource replacement?',
          options: [
            { id: 'a', text: 'POST' },
            { id: 'b', text: 'PATCH' },
            { id: 'c', text: 'PUT' },
            { id: 'd', text: 'GET' },
          ],
          correctOptionId: 'c',
          explanation: 'PUT replaces the entire resource. PATCH applies partial updates.',
        },
      ],
    },
    {
      id: 'rest-principles',
      slug: 'rest-principles',
      title: 'REST Principles & API Design',
      summary: 'Resource naming, pagination, filtering, versioning, and HATEOAS basics.',
      duration: '25 min',
      content: `
        <p>REST (Representational State Transfer) is an architectural style for designing networked APIs.</p>
        <h3>Core Principles</h3>
        <ul>
          <li><strong>Stateless</strong> — each request contains all info needed; no server-side session</li>
          <li><strong>Resource-based</strong> — everything is a resource identified by URL</li>
          <li><strong>Uniform interface</strong> — standard HTTP methods and status codes</li>
          <li><strong>JSON representation</strong> — data exchanged as JSON (typically)</li>
        </ul>
        <h3>API Design Best Practices</h3>
        <ul>
          <li>Version your API: <code>/api/v1/users</code></li>
          <li>Paginate collections: <code>?page=1&per-page=20</code></li>
          <li>Filter and sort: <code>?status=active&sort=-created_at</code></li>
          <li>Consistent error format across all endpoints</li>
          <li>Use plural nouns: <code>/users</code> not <code>/user</code></li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Paginated response structure',
          code: `{
  "data": [
    { "id": 1, "name": "Alice" },
    { "id": 2, "name": "Bob" }
  ],
  "meta": {
    "totalCount": 50,
    "pageCount": 5,
    "currentPage": 1,
    "perPage": 10
  },
  "links": {
    "self": "/api/v1/users?page=1",
    "next": "/api/v1/users?page=2",
    "last": "/api/v1/users?page=5"
  }
}`,
        },
        {
          title: 'Consistent error format',
          code: `{
  "name": "Unprocessable Entity",
  "message": "Validation failed",
  "code": 0,
  "status": 422,
  "errors": {
    "email": ["Email is required.", "Email is not valid."],
    "name": ["Name cannot be blank."]
  }
}`,
        },
      ],
      keyTakeaways: [
        'APIs should be stateless — use tokens, not sessions',
        'Use consistent response envelopes for success and errors',
        'Pagination prevents returning thousands of records at once',
        'Version APIs from day one (/v1/)',
      ],
      yiiRelevance: 'Yii REST supports pagination via yii\\data\\ActiveDataProvider. Serializers format output. UrlRule handles pretty URLs for resources.',
      quiz: [
        {
          id: 'q1',
          question: 'What does "stateless" mean for REST APIs?',
          options: [
            { id: 'a', text: 'The API has no database' },
            { id: 'b', text: 'Each request is self-contained with no server session' },
            { id: 'c', text: 'The API never changes' },
            { id: 'd', text: 'No authentication is needed' },
          ],
          correctOptionId: 'b',
          explanation: 'Stateless means the server does not store client state between requests. Auth tokens carry identity.',
        },
      ],
    },
    {
      id: 'headers-cors',
      slug: 'headers-cors',
      title: 'Headers, Content Negotiation & CORS',
      summary: 'Request/response headers, Accept, Authorization, and cross-origin requests.',
      duration: '20 min',
      content: `
        <p>HTTP headers carry metadata about requests and responses. REST APIs rely on specific headers for auth, content type, and CORS.</p>
        <h3>Important Request Headers</h3>
        <ul>
          <li><code>Content-Type: application/json</code> — body format</li>
          <li><code>Accept: application/json</code> — desired response format</li>
          <li><code>Authorization: Bearer &lt;token&gt;</code> — authentication</li>
        </ul>
        <h3>CORS</h3>
        <p>When a frontend on <code>localhost:3000</code> calls an API on <code>localhost:8080</code>, the browser enforces CORS. The API must respond with <code>Access-Control-Allow-Origin</code> headers.</p>
      `,
      codeExamples: [
        {
          title: 'CORS headers in PHP',
          code: `<?php

declare(strict_types=1);

header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}`,
        },
      ],
      keyTakeaways: [
        'Always set Content-Type for JSON APIs',
        'Handle OPTIONS preflight requests for CORS',
        'Authorization header carries Bearer tokens',
        'Yii CORS filter handles this automatically',
      ],
      yiiRelevance: 'Add yii\\filters\\Cors to REST controller behaviors. Yii parses Authorization headers for HttpBearerAuth filter.',
      quiz: [
        {
          id: 'q1',
          question: 'Which header carries a JWT or API token?',
          options: [
            { id: 'a', text: 'X-Token' },
            { id: 'b', text: 'Authorization' },
            { id: 'c', text: 'Cookie' },
            { id: 'd', text: 'Authentication' },
          ],
          correctOptionId: 'b',
          explanation: 'Authorization: Bearer <token> is the standard header for token-based auth.',
        },
      ],
    },
    {
      id: 'authentication',
      slug: 'authentication',
      title: 'Authentication Patterns',
      summary: 'API keys, Bearer tokens, JWT basics, and OAuth overview.',
      duration: '25 min',
      content: `
        <p>REST APIs must authenticate and authorize requests. Common patterns:</p>
        <h3>API Keys</h3>
        <p>Simple key in header or query param. Good for server-to-server, not ideal for public clients.</p>
        <h3>Bearer Token / JWT</h3>
        <p>Client sends <code>Authorization: Bearer eyJ...</code>. JWT (JSON Web Token) is a self-contained, signed token with claims (user id, expiry).</p>
        <h3>OAuth 2.0</h3>
        <p>Industry standard for delegated authorization. Yii integrates with auth clients for OAuth providers.</p>
        <h3>401 vs 403</h3>
        <ul>
          <li><code>401</code> — not authenticated (missing/invalid token)</li>
          <li><code>403</code> — authenticated but lacks permission</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Simple Bearer token check',
          code: `<?php

declare(strict_types=1);

function authenticate(): array
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

    if (!str_starts_with($header, 'Bearer ')) {
        http_response_code(401);
        echo json_encode(['error' => 'Authentication required']);
        exit;
    }

    $token = substr($header, 7);
    // Validate token against database or JWT decode
    return ['user_id' => 1, 'role' => 'admin'];
}`,
        },
        {
          title: 'JWT structure (conceptual)',
          code: `# JWT has 3 parts separated by dots:
# header.payload.signature

# Payload example (base64 decoded):
{
  "sub": "user-123",
  "iat": 1718000000,
  "exp": 1718086400,
  "role": "admin"
}`,
        },
      ],
      keyTakeaways: [
        'Never send tokens in URL query strings',
        'JWTs are stateless but hard to revoke — consider refresh tokens',
        '401 = who are you? 403 = you cannot do this',
        'Hash passwords with password_hash(), never store plain text',
      ],
      yiiRelevance: 'Yii provides HttpBearerAuth, HttpBasicAuth, and QueryParamAuth filters. Implement IdentityInterface on your User model for token validation.',
      quiz: [
        {
          id: 'q1',
          question: 'A valid token but insufficient permissions should return:',
          options: [
            { id: 'a', text: '401 Unauthorized' },
            { id: 'b', text: '403 Forbidden' },
            { id: 'c', text: '404 Not Found' },
            { id: 'd', text: '422 Unprocessable Entity' },
          ],
          correctOptionId: 'b',
          explanation: '403 means the user is authenticated but not authorized for this action.',
        },
      ],
    },
  ],
}
