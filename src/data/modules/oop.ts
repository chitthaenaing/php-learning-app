import type { Module } from '../../types'

export const oopModule: Module = {
  id: 'oop',
  slug: 'oop',
  title: 'Object-Oriented PHP',
  description: 'Classes, inheritance, interfaces, traits, and namespaces — Yii is deeply OOP.',
  icon: '🏗️',
  lessons: [
    {
      id: 'classes-objects',
      slug: 'classes-objects',
      title: 'Classes & Objects',
      summary: 'Creating classes, instantiating objects, constructors, and properties.',
      duration: '25 min',
      content: `
        <p>Yii is built entirely on OOP. Controllers, models, components, and filters are all classes.</p>
        <h3>Class Basics</h3>
        <p>A class defines a blueprint. An <strong>object</strong> is an instance of a class. Use <code>new ClassName()</code> to instantiate.</p>
        <h3>Visibility</h3>
        <ul>
          <li><code>public</code> — accessible everywhere</li>
          <li><code>protected</code> — accessible in class and subclasses</li>
          <li><code>private</code> — accessible only in the declaring class</li>
        </ul>
        <h3>Constructor</h3>
        <p><code>__construct()</code> runs when an object is created. PHP 8 supports constructor property promotion — declare properties directly in the constructor signature.</p>
        <h3>Readonly Properties</h3>
        <p>PHP 8.1+ <code>readonly</code> properties can only be set once — great for immutable DTOs in APIs.</p>
      `,
      codeExamples: [
        {
          title: 'Basic class with constructor promotion',
          code: `<?php

declare(strict_types=1);

class User
{
    public function __construct(
        public readonly int $id,
        public string $name,
        public string $email,
    ) {}

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
        ];
    }
}

$user = new User(1, 'Alice', 'alice@example.com');
print_r($user->toArray());`,
        },
        {
          title: 'Getters and setters',
          code: `<?php

declare(strict_types=1);

class Product
{
    public function __construct(
        private string $name,
        private float $price,
    ) {}

    public function getName(): string { return $this->name; }
    public function getPrice(): float { return $this->price; }

    public function setPrice(float $price): void
    {
        if ($price < 0) {
            throw new InvalidArgumentException('Price cannot be negative');
        }
        $this->price = $price;
    }
}`,
        },
      ],
      keyTakeaways: [
        'Use constructor property promotion for cleaner class definitions',
        'Choose visibility carefully — prefer private/protected over public',
        'readonly properties are set once and cannot change',
        'Methods use $this to refer to the current instance',
      ],
      yiiRelevance: 'Every Yii ActiveRecord model is a class. User::findOne(1) returns a User object. REST serializers call toArray() on models.',
      quiz: [
        {
          id: 'q1',
          question: 'What keyword creates a new instance of a class?',
          options: [
            { id: 'a', text: 'create' },
            { id: 'b', text: 'new' },
            { id: 'c', text: 'instance' },
            { id: 'd', text: 'make' },
          ],
          correctOptionId: 'b',
          explanation: 'Use new ClassName() to instantiate a class.',
        },
      ],
    },
    {
      id: 'inheritance',
      slug: 'inheritance',
      title: 'Inheritance & Polymorphism',
      summary: 'Extending classes, method overriding, and parent:: calls.',
      duration: '20 min',
      content: `
        <p>Inheritance lets a class extend another, inheriting its properties and methods. Yii uses inheritance heavily — your controllers extend <code>yii\\web\\Controller</code>, models extend <code>ActiveRecord</code>.</p>
        <h3>extends Keyword</h3>
        <p>A child class inherits all public/protected members from the parent. Override methods by redefining them. Call parent implementation with <code>parent::methodName()</code>.</p>
        <h3>final</h3>
        <p><code>final class</code> cannot be extended. <code>final method</code> cannot be overridden.</p>
        <h3>Polymorphism</h3>
        <p>A parent type reference can hold any child instance — enabling flexible, reusable code.</p>
      `,
      codeExamples: [
        {
          title: 'Inheritance example',
          code: `<?php

declare(strict_types=1);

abstract class BaseController
{
    protected function jsonResponse(array $data, int $status = 200): array
    {
        return ['status' => $status, 'body' => $data];
    }
}

class UserController extends BaseController
{
    public function index(): array
    {
        return $this->jsonResponse(['users' => []]);
    }
}

$controller = new UserController();
print_r($controller->index());`,
        },
        {
          title: 'Overriding with parent::',
          code: `<?php

declare(strict_types=1);

class Model
{
    public function rules(): array
    {
        return [];
    }
}

class User extends Model
{
    public function rules(): array
    {
        return array_merge(parent::rules(), [
            'email' => 'required|email',
            'name' => 'required|string|max:255',
        ]);
    }
}`,
        },
      ],
      keyTakeaways: [
        'Use extends for is-a relationships',
        'Call parent::method() to extend, not replace, parent behavior',
        'Yii controllers and models inherit framework base classes',
        'abstract classes cannot be instantiated directly',
      ],
      yiiRelevance: 'Your REST controller extends yii\\rest\\ActiveController. You override actions() and behaviors() to customize API behavior while inheriting CRUD operations.',
      quiz: [
        {
          id: 'q1',
          question: 'How do you call the parent class version of a method?',
          options: [
            { id: 'a', text: 'super::method()' },
            { id: 'b', text: 'parent::method()' },
            { id: 'c', text: 'base::method()' },
            { id: 'd', text: 'this->parent->method()' },
          ],
          correctOptionId: 'b',
          explanation: 'PHP uses parent::methodName() to invoke the parent class implementation.',
        },
      ],
    },
    {
      id: 'interfaces-abstract',
      slug: 'interfaces-abstract',
      title: 'Interfaces & Abstract Classes',
      summary: 'Contracts, abstract methods, and when to use each.',
      duration: '20 min',
      content: `
        <p>Interfaces define <strong>contracts</strong> — what methods a class must implement. Abstract classes provide partial implementations.</p>
        <h3>Interfaces</h3>
        <p>Declare with <code>interface</code>. A class <code>implements</code> one or more interfaces. All interface methods must be public.</p>
        <h3>Abstract Classes</h3>
        <p>Can have both abstract methods (no body) and concrete methods. Cannot be instantiated. Single inheritance only.</p>
        <h3>When to Use Which</h3>
        <ul>
          <li><strong>Interface</strong> — define a capability (Serializable, Cacheable)</li>
          <li><strong>Abstract class</strong> — share common implementation (BaseModel)</li>
        </ul>
      `,
      codeExamples: [
        {
          title: 'Interface implementation',
          code: `<?php

declare(strict_types=1);

interface JsonSerializable
{
    public function toArray(): array;
}

class Article implements JsonSerializable
{
    public function __construct(
        public int $id,
        public string $title,
    ) {}

    public function toArray(): array
    {
        return ['id' => $this->id, 'title' => $this->title];
    }
}`,
        },
        {
          title: 'Abstract class',
          code: `<?php

declare(strict_types=1);

abstract class Repository
{
    abstract public function find(int $id): ?object;
    abstract public function save(object $entity): bool;

    public function exists(int $id): bool
    {
        return $this->find($id) !== null;
    }
}`,
        },
      ],
      keyTakeaways: [
        'Interfaces define what a class must do, not how',
        'A class can implement multiple interfaces',
        'Abstract classes can share common method implementations',
        'Yii components often implement yii\\base\\Configurable and other interfaces',
      ],
      yiiRelevance: 'Yii uses interfaces like IdentityInterface for authentication. Your User model implements it to enable login. Service classes often implement repository interfaces for testability.',
      quiz: [
        {
          id: 'q1',
          question: 'Can a class implement multiple interfaces in PHP?',
          options: [
            { id: 'a', text: 'No, only one' },
            { id: 'b', text: 'Yes, comma-separated' },
            { id: 'c', text: 'Only with traits' },
            { id: 'd', text: 'Only abstract classes can' },
          ],
          correctOptionId: 'b',
          explanation: 'class Foo implements Bar, Baz — multiple interfaces are supported.',
        },
      ],
    },
    {
      id: 'traits',
      slug: 'traits',
      title: 'Traits',
      summary: 'Horizontal code reuse without inheritance limitations.',
      duration: '15 min',
      content: `
        <p>PHP supports single inheritance only. <strong>Traits</strong> solve horizontal reuse — mix in methods to any class.</p>
        <p>Yii uses traits internally. Your models might use traits for TimestampBehavior-like functionality or shared serialization logic.</p>
        <h3>Syntax</h3>
        <p>Define with <code>trait</code>, use with <code>use TraitName;</code> inside a class. If multiple traits have conflicting methods, resolve with <code>insteadof</code> and <code>as</code>.</p>
      `,
      codeExamples: [
        {
          title: 'Using traits',
          code: `<?php

declare(strict_types=1);

trait Timestampable
{
    public ?string $createdAt = null;
    public ?string $updatedAt = null;

    public function touch(): void
    {
        $now = date('Y-m-d H:i:s');
        $this->updatedAt = $now;
        if ($this->createdAt === null) {
            $this->createdAt = $now;
        }
    }
}

class Post
{
    use Timestampable;

    public function __construct(public string $title) {}
}

$post = new Post('Hello');
$post->touch();
echo $post->createdAt;`,
        },
      ],
      keyTakeaways: [
        'Traits add methods to classes without inheritance',
        'A class can use multiple traits',
        'Resolve naming conflicts with insteadof/as',
        'Prefer composition over excessive trait usage',
      ],
      yiiRelevance: 'Yii behaviors are conceptually similar to traits — reusable logic attached to components. Understanding traits helps you understand Yii behaviors.',
      quiz: [
        {
          id: 'q1',
          question: 'What keyword includes a trait in a class?',
          options: [
            { id: 'a', text: 'include' },
            { id: 'b', text: 'use TraitName inside the class' },
            { id: 'c', text: 'trait' },
            { id: 'd', text: 'mix' },
          ],
          correctOptionId: 'b',
          explanation: 'Inside a class body, use TraitName; imports the trait methods.',
        },
      ],
    },
    {
      id: 'magic-methods',
      slug: 'magic-methods',
      title: 'Static Members & Magic Methods',
      summary: '__construct, __get, __set, __toString, and static methods.',
      duration: '20 min',
      content: `
        <p>Magic methods (double underscore) are called automatically by PHP in special situations. Static members belong to the class, not instances.</p>
        <h3>Common Magic Methods</h3>
        <ul>
          <li><code>__construct</code> — object creation</li>
          <li><code>__get / __set</code> — accessing undefined properties</li>
          <li><code>__call</code> — calling undefined methods</li>
          <li><code>__toString</code> — object to string conversion</li>
          <li><code>__invoke</code> — object called as function</li>
        </ul>
        <h3>Static Methods</h3>
        <p>Called on the class: <code>User::findAll()</code>. Yii ActiveRecord uses static methods extensively for queries.</p>
      `,
      codeExamples: [
        {
          title: 'Static factory method',
          code: `<?php

declare(strict_types=1);

class ApiResponse
{
    public function __construct(
        public bool $success,
        public mixed $data = null,
        public ?string $message = null,
    ) {}

    public static function ok(mixed $data): self
    {
        return new self(true, $data);
    }

    public static function error(string $message): self
    {
        return new self(false, null, $message);
    }

    public function toJson(): string
    {
        return json_encode([
            'success' => $this->success,
            'data' => $this->data,
            'message' => $this->message,
        ]);
    }
}

echo ApiResponse::ok(['id' => 1])->toJson();`,
        },
        {
          title: '__get magic method',
          code: `<?php

declare(strict_types=1);

class Config
{
    private array $data = ['host' => 'localhost', 'port' => 3306];

    public function __get(string $name): mixed
    {
        return $this->data[$name] ?? null;
    }
}

$config = new Config();
echo $config->host; // localhost via __get`,
        },
      ],
      keyTakeaways: [
        'Static methods are called on the class, not an instance',
        'Magic methods enable dynamic property/method access',
        'Yii ActiveRecord::find() is a static query method',
        'Use magic methods sparingly — they can hide bugs',
      ],
      yiiRelevance: 'ActiveRecord::findOne(), ::findAll(), and ::find() are static. Yii models use __get/__set for attribute access: $model->email reads the email column.',
      quiz: [
        {
          id: 'q1',
          question: 'How do you call a static method named find on class User?',
          options: [
            { id: 'a', text: '$user->find()' },
            { id: 'b', text: 'User::find()' },
            { id: 'c', text: 'User.find()' },
            { id: 'd', text: 'static::User::find()' },
          ],
          correctOptionId: 'b',
          explanation: 'Static methods use ClassName::methodName() syntax.',
        },
      ],
    },
    {
      id: 'namespaces-autoloading',
      slug: 'namespaces-autoloading',
      title: 'Namespaces & Autoloading',
      summary: 'Organizing code, PSR-4 autoloading, and use statements.',
      duration: '25 min',
      content: `
        <p>Namespaces prevent naming conflicts and organize code into logical groups. Yii relies on PSR-4 autoloading via Composer.</p>
        <h3>Namespace Syntax</h3>
        <p><code>namespace App\\Controllers;</code> at the top of a file. Import with <code>use App\\Models\\User;</code></p>
        <h3>PSR-4 Autoloading</h3>
        <p>Composer maps namespaces to directories. <code>App\\Models\\User</code> → <code>src/Models/User.php</code></p>
        <h3>Fully Qualified Names</h3>
        <p>Prefix with <code>\\</code> for global namespace: <code>\\DateTime</code>. Relative: <code>Models\\User</code> within <code>App\\</code> namespace.</p>
      `,
      codeExamples: [
        {
          title: 'Namespaces and use statements',
          code: `<?php

declare(strict_types=1);

namespace App\\Controllers;

use App\\Models\\User;
use yii\\web\\Controller;
use yii\\web\\NotFoundHttpException;

class UserController extends Controller
{
    public function actionView(int $id): array
    {
        $user = User::findOne($id);
        if ($user === null) {
            throw new NotFoundHttpException('User not found');
        }
        return $user->toArray();
    }
}`,
        },
        {
          title: 'composer.json autoload section',
          filename: 'composer.json',
          code: `{
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    }
}`,
        },
      ],
      keyTakeaways: [
        'One namespace per file, matching directory structure',
        'use imports classes — does not include the file (autoloading does)',
        'Composer PSR-4 autoloading is standard in Yii projects',
        'Yii core lives in the yii\\ namespace',
      ],
      yiiRelevance: 'Yii app structure uses namespaces: app\\controllers, app\\models. Composer autoloads everything. Understanding namespaces is mandatory for navigating Yii code.',
      quiz: [
        {
          id: 'q1',
          question: 'What autoloading standard does Composer use by default?',
          options: [
            { id: 'a', text: 'PSR-0' },
            { id: 'b', text: 'PSR-4' },
            { id: 'c', text: 'PSR-7' },
            { id: 'd', text: 'SPL' },
          ],
          correctOptionId: 'b',
          explanation: 'PSR-4 maps namespaces to directory paths. PSR-7 is about HTTP messages.',
        },
      ],
    },
  ],
}
