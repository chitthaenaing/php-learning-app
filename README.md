# PHP → Yii REST API Learning App

An interactive web app to learn PHP from scratch, with a clear path toward building REST APIs using the Yii framework.

## What's covered

| Module | Topics |
|--------|--------|
| **PHP Fundamentals** | Setup, variables, types, control flow, arrays, strings, functions |
| **Object-Oriented PHP** | Classes, inheritance, interfaces, traits, magic methods, namespaces |
| **PHP for Web & APIs** | Superglobals, JSON, exceptions, Composer, PDO |
| **REST API Concepts** | HTTP methods, status codes, API design, headers, CORS, authentication |
| **Yii Framework** | Setup, MVC, ActiveRecord, REST controllers, validation, filters, full API build |

**28 lessons** with code examples, quizzes, and Yii-specific relevance notes.

## Getting started

```bash
cd php-learning-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Running PHP examples locally

Lessons include PHP code you can run on your machine:

```bash
# Install PHP 8.2+ and Composer
brew install php composer   # macOS

# Save a lesson example to a file and run it
php hello.php
```

## Features

- Structured learning path from PHP basics to Yii REST APIs
- Syntax-highlighted PHP, JSON, and bash code examples
- Interactive quizzes with explanations
- Progress tracking (saved in browser localStorage)
- Sidebar navigation across all modules and lessons

## Tech stack

- Vue 3 + TypeScript + Vite
- Vue Router
- Highlight.js for code syntax highlighting

## Recommended learning order

1. Complete **PHP Fundamentals** and **OOP** modules first
2. Work through **PHP for Web & APIs** while installing PHP locally
3. Study **REST API Concepts** to understand HTTP semantics
4. Build along with the **Yii Framework** module — create a real project with Composer

## Next steps after finishing

- Build a real API: `composer create-project yiisoft/yii2-app-basic my-api`
- Add JWT auth with `firebase/php-jwt`
- Write API tests with Codeception
- Deploy with Docker + Nginx + PHP-FPM
