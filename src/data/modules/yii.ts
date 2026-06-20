import type { Module } from '../../types'

export const yiiModule: Module = {
  id: 'yii',
  slug: 'yii',
  title: 'Yii Framework & REST APIs',
  description: 'Yii architecture, MVC, ActiveRecord, REST controllers, validation, filters, and building a complete API.',
  icon: '⚡',
  lessons: [
    {
      id: 'yii-setup',
      slug: 'yii-setup',
      title: 'Yii Setup & Architecture',
      summary: 'Installing Yii, project structure, and how the framework bootstraps.',
      duration: '25 min',
      content: `
        <p><strong>Yii 2</strong> is a high-performance PHP framework perfect for REST APIs. It follows MVC architecture and convention-over-configuration.</p>
        <h3>Installation</h3>
        <pre><code>composer create-project --prefer-dist yiisoft/yii2-app-basic my-api
cd my-api
php yii serve</code></pre>
        <h3>Project Structure</h3>
        <ul>
          <li><code>config/</code> — application configuration (web.php, db.php)</li>
          <li><code>controllers/</code> — handle HTTP requests</li>
          <li><code>models/</code> — ActiveRecord models and form models</li>
          <li><code>modules/</code> — self-contained feature modules (e.g., api/v1)</li>
          <li><code>components/</code> — reusable application components</li>
          <li><code>web/</code> — entry point (index.php) and public assets</li>
          <li><code>vendor/</code> — Composer dependencies</li>
        </ul>
        <h3>Application Lifecycle</h3>
        <p>Request → index.php → Application → Route → Controller action → Response</p>
      `,
      codeExamples: [
        {
          title: 'web/index.php entry point (simplified)',
          filename: 'web/index.php',
          code: `<?php

require __DIR__ . '/../vendor/autoload.php';
require __DIR__ . '/../vendor/yiisoft/yii2/Yii.php';

$config = require __DIR__ . '/../config/web.php';

(new yii\\web\\Application($config))->run();`,
        },
        {
          title: 'config/web.php essentials',
          filename: 'config/web.php',
          code: `<?php

return [
    'id' => 'my-api',
    'basePath' => dirname(__DIR__),
    'components' => [
        'request' => [
            'parsers' => [
                'application/json' => 'yii\\web\\JsonParser',
            ],
        ],
        'response' => [
            'format' => yii\\web\\Response::FORMAT_JSON,
        ],
        'urlManager' => [
            'enablePrettyUrl' => true,
            'showScriptName' => false,
            'rules' => [
                ['class' => 'yii\\rest\\UrlRule', 'controller' => 'user'],
            ],
        ],
        'db' => require __DIR__ . '/db.php',
    ],
];`,
        },
      ],
      keyTakeaways: [
        'Install Yii via Composer create-project',
        'Configure JSON parsing in request component for REST',
        'Set response format to JSON for API-only apps',
        'enablePrettyUrl removes index.php from URLs',
      ],
      yiiRelevance: 'This IS Yii — understanding the bootstrap flow and config files is your starting point for every Yii REST project.',
      quiz: [
        {
          id: 'q1',
          question: 'How do you install a new Yii 2 basic app?',
          options: [
            { id: 'a', text: 'npm install yii2' },
            { id: 'b', text: 'composer create-project yiisoft/yii2-app-basic' },
            { id: 'c', text: 'git clone yii2' },
            { id: 'd', text: 'php install yii' },
          ],
          correctOptionId: 'b',
          explanation: 'Yii is installed via Composer: composer create-project yiisoft/yii2-app-basic project-name',
        },
      ],
    },
    {
      id: 'yii-mvc',
      slug: 'yii-mvc',
      title: 'MVC in Yii',
      summary: 'Controllers, models, views (and why REST apps skip views).',
      duration: '20 min',
      content: `
        <p>MVC separates concerns: <strong>Models</strong> handle data, <strong>Views</strong> present output, <strong>Controllers</strong> orchestrate.</p>
        <h3>Controllers</h3>
        <p>Extend <code>yii\\web\\Controller</code> or <code>yii\\rest\\ActiveController</code>. Actions are methods named <code>actionXxx</code> mapped to routes.</p>
        <h3>Models</h3>
        <p>Two types: <strong>ActiveRecord</strong> (database entities) and <strong>Form Models</strong> (validation/input). REST APIs use both heavily.</p>
        <h3>Views in REST</h3>
        <p>REST APIs skip traditional HTML views. The "view" is JSON serialization via Yii's REST Serializer.</p>
      `,
      codeExamples: [
        {
          title: 'Basic controller action',
          filename: 'controllers/SiteController.php',
          code: `<?php

namespace app\\controllers;

use yii\\web\\Controller;
use yii\\web\\Response;

class SiteController extends Controller
{
    public function actionIndex(): array
    {
        \\Yii::$app->response->format = Response::FORMAT_JSON;
        return ['message' => 'Welcome to the API'];
    }
}`,
        },
        {
          title: 'Action naming convention',
          code: `# URL → Controller::action

GET  /site/index  → SiteController::actionIndex()
GET  /user/view?id=1 → UserController::actionView($id)
POST /user/create → UserController::actionCreate()`,
        },
      ],
      keyTakeaways: [
        'Actions are methods prefixed with action',
        'Controllers return arrays for JSON APIs',
        'Models validate and persist data',
        'REST replaces HTML views with JSON serialization',
      ],
      yiiRelevance: 'Every endpoint you build will be a controller action returning data that Yii serializes to JSON.',
      quiz: [
        {
          id: 'q1',
          question: 'What method handles GET /user/view?id=5?',
          options: [
            { id: 'a', text: 'UserController::view(5)' },
            { id: 'b', text: 'UserController::actionView(5)' },
            { id: 'c', text: 'UserController::getView(5)' },
            { id: 'd', text: 'User::findView(5)' },
          ],
          correctOptionId: 'b',
          explanation: 'Yii actions are methods named actionXxx. actionView handles the view action.',
        },
      ],
    },
    {
      id: 'active-record',
      slug: 'active-record',
      title: 'Active Record & Database',
      summary: 'Creating models, migrations, relationships, and querying data.',
      duration: '30 min',
      content: `
        <p>ActiveRecord (AR) is Yii's ORM — each model class maps to a database table. It wraps PDO with an intuitive API.</p>
        <h3>Creating Models</h3>
        <p>Use Gii code generator or create manually extending <code>yii\\db\\ActiveRecord</code>.</p>
        <h3>Migrations</h3>
        <p>Version-controlled database schema: <code>php yii migrate/create create_user_table</code></p>
        <h3>Query Methods</h3>
        <ul>
          <li><code>User::findOne($id)</code> — find by PK</li>
          <li><code>User::find()->where(['status' => 1])->all()</code> — query builder</li>
          <li><code>$user->save()</code> — insert or update</li>
          <li><code>$user->delete()</code> — delete row</li>
        </ul>
        <h3>Relationships</h3>
        <p>hasOne, hasMany, belongsTo — define relations between models for nested API responses.</p>
      `,
      codeExamples: [
        {
          title: 'ActiveRecord model',
          filename: 'models/User.php',
          code: `<?php

namespace app\\models;

use yii\\db\\ActiveRecord;

class User extends ActiveRecord
{
    public static function tableName(): string
    {
        return 'user';
    }

    public function rules(): array
    {
        return [
            [['name', 'email'], 'required'],
            ['email', 'email'],
            ['email', 'unique'],
        ];
    }

    public function fields(): array
    {
        return ['id', 'name', 'email', 'created_at'];
    }
}`,
        },
        {
          title: 'Migration file',
          filename: 'migrations/m240101_000001_create_user_table.php',
          code: `<?php

use yii\\db\\Migration;

class m240101_000001_create_user_table extends Migration
{
    public function safeUp(): void
    {
        $this->createTable('user', [
            'id' => $this->primaryKey(),
            'name' => $this->string(255)->notNull(),
            'email' => $this->string(255)->notNull()->unique(),
            'created_at' => $this->integer()->notNull(),
        ]);
    }

    public function safeDown(): void
    {
        $this->dropTable('user');
    }
}`,
        },
        {
          title: 'Querying data',
          code: `<?php

// Find one
$user = User::findOne(1);

// Find with conditions
$activeUsers = User::find()
    ->where(['status' => 1])
    ->orderBy(['created_at' => SORT_DESC])
    ->limit(10)
    ->all();

// Create and save
$user = new User();
$user->name = 'Alice';
$user->email = 'alice@example.com';
$user->save(); // runs validation via rules()`,
        },
      ],
      keyTakeaways: [
        'ActiveRecord maps 1:1 to database tables',
        'rules() defines validation — runs automatically on save()',
        'fields() controls which attributes appear in API responses',
        'Use migrations for all schema changes',
      ],
      yiiRelevance: 'ActiveRecord is the heart of Yii REST APIs. Your REST controller modelClass points to an ActiveRecord model.',
      quiz: [
        {
          id: 'q1',
          question: 'Which method defines validation rules on a Yii model?',
          options: [
            { id: 'a', text: 'validate()' },
            { id: 'b', text: 'rules()' },
            { id: 'c', text: 'validators()' },
            { id: 'd', text: 'scenarios()' },
          ],
          correctOptionId: 'b',
          explanation: 'rules() returns an array of validation rules applied on save() and validate().',
        },
      ],
    },
    {
      id: 'rest-controllers',
      slug: 'rest-controllers',
      title: 'REST Controllers',
      summary: 'ActiveController, customizing actions, serializers, and URL rules.',
      duration: '30 min',
      content: `
        <p>Yii provides <code>yii\\rest\\ActiveController</code> that implements full CRUD with minimal code.</p>
        <h3>Built-in Actions</h3>
        <ul>
          <li><code>index</code> — GET /users (list with pagination)</li>
          <li><code>view</code> — GET /users/1</li>
          <li><code>create</code> — POST /users</li>
          <li><code>update</code> — PUT /users/1</li>
          <li><code>delete</code> — DELETE /users/1</li>
        </ul>
        <h3>Customization</h3>
        <p>Override <code>actions()</code> to customize or disable actions. Override <code>behaviors()</code> for auth and CORS.</p>
      `,
      codeExamples: [
        {
          title: 'Minimal REST controller',
          filename: 'controllers/UserController.php',
          code: `<?php

namespace app\\controllers;

use yii\\rest\\ActiveController;
use app\\models\\User;

class UserController extends ActiveController
{
    public $modelClass = User::class;

    public function behaviors(): array
    {
        $behaviors = parent::behaviors();

        $behaviors['authenticator'] = [
            'class' => 'yii\\filters\\auth\\HttpBearerAuth',
        ];

        $behaviors['corsFilter'] = [
            'class' => 'yii\\filters\\Cors',
        ];

        return $behaviors;
    }
}`,
        },
        {
          title: 'URL rule in config',
          filename: 'config/web.php',
          code: `'urlManager' => [
    'enablePrettyUrl' => true,
    'showScriptName' => false,
    'rules' => [
        [
            'class' => 'yii\\rest\\UrlRule',
            'controller' => ['user', 'post'],
            'pluralize' => true,
        ],
    ],
],`,
        },
        {
          title: 'Custom action in REST controller',
          code: `<?php

public function actions(): array
{
    $actions = parent::actions();
    unset($actions['delete']); // disable delete
    return $actions;
}

public function actionSearch(string $q): array
{
    return User::find()
        ->where(['like', 'name', $q])
        ->limit(20)
        ->all();
}`,
        },
      ],
      keyTakeaways: [
        'ActiveController gives you CRUD in ~10 lines',
        'Set modelClass to your ActiveRecord model',
        'Use UrlRule for automatic RESTful routing',
        'Override actions() to customize available endpoints',
      ],
      yiiRelevance: 'This is the core of your Yii REST API. Most endpoints come from ActiveController with customization via behaviors and actions.',
      quiz: [
        {
          id: 'q1',
          question: 'What property tells ActiveController which model to use?',
          options: [
            { id: 'a', text: '$activeModel' },
            { id: 'b', text: '$modelClass' },
            { id: 'c', text: '$resource' },
            { id: 'd', text: '$tableName' },
          ],
          correctOptionId: 'b',
          explanation: 'public $modelClass = User::class tells the REST controller which ActiveRecord to CRUD.',
        },
      ],
    },
    {
      id: 'validation-forms',
      slug: 'validation-forms',
      title: 'Validation & Form Models',
      summary: 'Validation rules, scenarios, safe attributes, and input handling.',
      duration: '25 min',
      content: `
        <p>Validation protects your API from bad data. Yii's validation is declarative — define rules on models.</p>
        <h3>Built-in Validators</h3>
        <ul>
          <li><code>required</code>, <code>string</code>, <code>integer</code>, <code>email</code></li>
          <li><code>unique</code>, <code>exist</code>, <code>in</code>, <code>compare</code></li>
          <li><code>safe</code> — allow mass assignment</li>
        </ul>
        <h3>Scenarios</h3>
        <p>Different rules for create vs update: <code>$model->scenario = 'create'</code></p>
        <h3>Mass Assignment</h3>
        <p><code>$model->load($data, '')</code> loads POST/JSON body into model. Only attributes listed in rules() as safe are loaded.</p>
      `,
      codeExamples: [
        {
          title: 'Validation rules and scenarios',
          filename: 'models/User.php',
          code: `<?php

public function rules(): array
{
    return [
        [['name', 'email'], 'required'],
        ['email', 'email'],
        ['email', 'unique', 'on' => 'create'],
        ['status', 'in', 'range' => ['active', 'inactive']],
        ['name', 'string', 'min' => 2, 'max' => 100],
    ];
}

public function scenarios(): array
{
    return [
        'create' => ['name', 'email', 'status'],
        'update' => ['name', 'status'],
    ];
}`,
        },
        {
          title: 'Handling create with validation',
          code: `<?php

public function actionCreate(): User|array
{
    $model = new User(['scenario' => 'create']);
    $model->load(\\Yii::$app->request->bodyParams, '');

    if ($model->save()) {
        \\Yii::$app->response->statusCode = 201;
        return $model;
    }

    \\Yii::$app->response->statusCode = 422;
    return ['errors' => $model->errors];
}`,
        },
      ],
      keyTakeaways: [
        'Validation runs automatically on save()',
        '$model->errors contains field-level error messages',
        'Use scenarios to apply different rules per action',
        'Return 422 with errors array for validation failures',
      ],
      yiiRelevance: 'Every POST/PUT endpoint loads body params into a model and validates before saving. This is standard Yii REST flow.',
      quiz: [
        {
          id: 'q1',
          question: 'Where are validation error messages stored after a failed save()?',
          options: [
            { id: 'a', text: '$model->error' },
            { id: 'b', text: '$model->errors' },
            { id: 'c', text: '$model->getErrors()' },
            { id: 'd', text: 'Both B and C' },
          ],
          correctOptionId: 'd',
          explanation: '$model->errors is a property and getErrors() is the method — both access validation errors.',
        },
      ],
    },
    {
      id: 'filters-behaviors',
      slug: 'filters-behaviors',
      title: 'Filters, Behaviors & Events',
      summary: 'Authentication filters, access control, rate limiting, and TimestampBehavior.',
      duration: '25 min',
      content: `
        <p>Filters run before/after controller actions. Behaviors attach reusable functionality to components.</p>
        <h3>Common Filters</h3>
        <ul>
          <li><code>HttpBearerAuth</code> — validate Bearer token</li>
          <li><code>AccessControl</code> — role-based permissions</li>
          <li><code>Cors</code> — cross-origin headers</li>
          <li><code>RateLimiter</code> — throttle requests</li>
          <li><code>ContentNegotiator</code> — response format</li>
        </ul>
        <h3>Behaviors</h3>
        <p>TimestampBehavior auto-sets created_at/updated_at. BlameableBehavior tracks who created records.</p>
      `,
      codeExamples: [
        {
          title: 'Full behaviors setup',
          filename: 'controllers/UserController.php',
          code: `<?php

use yii\\filters\\auth\\HttpBearerAuth;
use yii\\filters\\AccessControl;
use yii\\filters\\Cors;

public function behaviors(): array
{
    $behaviors = parent::behaviors();

    $behaviors['corsFilter'] = [
        'class' => Cors::class,
    ];

    $behaviors['authenticator'] = [
        'class' => HttpBearerAuth::class,
        'except' => ['login', 'options'],
    ];

    $behaviors['access'] = [
        'class' => AccessControl::class,
        'rules' => [
            ['allow' => true, 'actions' => ['login'], 'roles' => ['?']],
            ['allow' => true, 'roles' => ['@']],
        ],
    ];

    return $behaviors;
}`,
        },
        {
          title: 'TimestampBehavior on model',
          code: `<?php

use yii\\behaviors\\TimestampBehavior;

public function behaviors(): array
{
    return [
        TimestampBehavior::class,
    ];
}`,
        },
      ],
      keyTakeaways: [
        'behaviors() on controllers configure filters',
        'except/only limit which actions a filter applies to',
        'AccessControl uses roles: ? = guest, @ = authenticated',
        'Attach TimestampBehavior to auto-manage timestamps',
      ],
      yiiRelevance: 'Securing your REST API is done entirely through behaviors — auth, CORS, and access control.',
      quiz: [
        {
          id: 'q1',
          question: 'In AccessControl, what does role "@" mean?',
          options: [
            { id: 'a', text: 'Admin users only' },
            { id: 'b', text: 'Any authenticated user' },
            { id: 'c', text: 'Anonymous users' },
            { id: 'd', text: 'API key holders' },
          ],
          correctOptionId: 'b',
          explanation: '@ = authenticated user, ? = guest (not logged in).',
        },
      ],
    },
    {
      id: 'complete-api',
      slug: 'complete-api',
      title: 'Building a Complete REST API',
      summary: 'End-to-end project: users API with auth, validation, pagination, and testing.',
      duration: '45 min',
      content: `
        <p>Let's put it all together. Here's the complete flow for a production-ready Users API.</p>
        <h3>Step-by-Step</h3>
        <ol>
          <li>Create Yii project with Composer</li>
          <li>Configure JSON request/response in web.php</li>
          <li>Create migration and User model</li>
          <li>Implement IdentityInterface for auth</li>
          <li>Create UserController extending ActiveController</li>
          <li>Add auth, CORS, and access control behaviors</li>
          <li>Configure REST UrlRule</li>
          <li>Test with curl or Postman</li>
        </ol>
        <h3>Testing with curl</h3>
        <pre><code>curl -X POST http://localhost:8080/users \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Alice","email":"alice@example.com"}'

curl http://localhost:8080/users/1 \\
  -H "Authorization: Bearer YOUR_TOKEN"</code></pre>
        <h3>Next Steps</h3>
        <ul>
          <li>Add API versioning (modules/api/v1)</li>
          <li>Implement JWT with firebase/php-jwt</li>
          <li>Add integration tests with Codeception</li>
          <li>Deploy with Docker + Nginx + PHP-FPM</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Complete User model with IdentityInterface',
          filename: 'models/User.php',
          code: `<?php

namespace app\\models;

use yii\\db\\ActiveRecord;
use yii\\web\\IdentityInterface;
use yii\\behaviors\\TimestampBehavior;

class User extends ActiveRecord implements IdentityInterface
{
    public static function tableName(): string { return 'user'; }

    public function behaviors(): array
    {
        return [TimestampBehavior::class];
    }

    public function rules(): array
    {
        return [
            [['name', 'email'], 'required'],
            ['email', 'email'],
            ['email', 'unique'],
        ];
    }

    public function fields(): array
    {
        return ['id', 'name', 'email', 'created_at'];
    }

    public static function findIdentity($id): ?self
    {
        return static::findOne($id);
    }

    public static function findIdentityByAccessToken($token, $type = null): ?self
    {
        return static::findOne(['access_token' => $token]);
    }

    public function getId(): int { return $this->id; }
    public function getAuthKey(): string { return $this->auth_key; }
    public function validateAuthKey($authKey): bool { return $this->auth_key === $authKey; }
}`,
        },
        {
          title: 'Test the API',
          code: `# List users
curl -s http://localhost:8080/users | jq

# Create user
curl -s -X POST http://localhost:8080/users \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Bob","email":"bob@example.com"}' | jq

# Validation error (422)
curl -s -X POST http://localhost:8080/users \\
  -H "Content-Type: application/json" \\
  -d '{"name":""}' | jq`,
        },
      ],
      keyTakeaways: [
        'A full CRUD API needs: model + migration + controller + config',
        'IdentityInterface enables token-based auth',
        'Test every endpoint with curl before building a frontend',
        'Use modules for API versioning as your API grows',
      ],
      yiiRelevance: 'This lesson is the capstone — everything prior builds to this complete Yii REST API workflow.',
      quiz: [
        {
          id: 'q1',
          question: 'Which interface must a User model implement for Bearer token auth?',
          options: [
            { id: 'a', text: 'Authenticatable' },
            { id: 'b', text: 'IdentityInterface' },
            { id: 'c', text: 'UserInterface' },
            { id: 'd', text: 'TokenInterface' },
          ],
          correctOptionId: 'b',
          explanation: 'IdentityInterface with findIdentityByAccessToken() enables HttpBearerAuth.',
        },
        {
          id: 'q2',
          question: 'What HTTP status should validation errors return?',
          options: [
            { id: 'a', text: '400' },
            { id: 'b', text: '401' },
            { id: 'c', text: '422' },
            { id: 'd', text: '500' },
          ],
          correctOptionId: 'c',
          explanation: '422 Unprocessable Entity is the standard for validation errors with field details.',
        },
      ],
    },
  ],
}
