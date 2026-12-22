# Каталог товарів

Навчальний односторінковий застосунок для перегляду, пошуку, створення,
редагування та видалення товарів. Дані завантажуються з DummyJSON, а локальні
зміни зберігаються в браузері через Zustand і `localStorage`.

## Технології

- React 19
- TypeScript у strict-режимі
- Vite
- React Router
- React Hook Form
- Zod
- Zustand
- ESLint і Prettier

## Запуск

```bash
npm install
cp .env.example .env
npm run dev
```

Застосунок доступний за адресою `http://localhost:5173`.

Перевірка кодової бази:

```bash
npm run lint
npm run format:check
npm run build
```

Базова адреса API налаштовується змінною `VITE_API_BASE_URL`.

## Маршрути

- `/` — список і пошук товарів
- `/products/new` — створення товару
- `/products/:id` — деталі товару
- `/products/:id/edit` — редагування товару
- `/cart` — кошик
- Будь-який інший маршрут — сторінка 404

## Структура компонентів

```mermaid
flowchart TD
  App --> Header
  App --> ProductsPage
  App --> ProductPage
  App --> ProductFormPage
  App --> CartPage
  App --> NotFoundPage
  ProductsPage --> ProductList
  ProductList --> ProductItem["Картка товару × N"]
  ProductPage --> ProductForm["Форма товару на маршруті редагування"]
  ProductFormPage --> ProductForm
  CartPage --> CartItem["Елемент кошика × N"]
```

## Потік даних

```mermaid
flowchart TD
  API[("DummyJSON API")] -- read --> ProductData["API-модуль і hooks"]
  ProductData -- products --> ProductsPage
  ProductData -- product --> ProductPage
  Changes[("Zustand: ProductChangesStore")] -- added, updated, deleted --> ProductData
  ProductFormPage -- created, updated --> Changes
  ProductPage -- deleted --> Changes
  Cart[("Zustand: CartStore")] -- count --> Header
  Cart -- items, quantity --> CartPage
  ProductPage -- add --> Cart
  CartPage -- change, remove --> Cart
  Changes -- persist --> LocalStorage[("localStorage")]
  Cart -- persist --> LocalStorage
```

## Локальні зміни

DummyJSON не зберігає зміни. Додані товари мають унікальні `local-*` ID.
Редагування та видалення API-товарів і локальних товарів зберігаються
локально. Видалені товари приховуються в списку й на прямому URL. Кошик
також зберігається в `localStorage`.

## Результат роботи

- налаштовано Vite, ESLint і Prettier;
- додано маршрути та спільний заголовок;
- реалізовано завантаження, пошук, помилки, retry і порожні стани;
- додано локальний merge added/updated/deleted даних;
- створено спільну форму з Zod і React Hook Form;
- додано підтвердження видалення;
- реалізовано кошик із кількістю та загальною сумою;
- додано видимий skip-link і фокуси клавіатурою.

## Доступність

Структурна перевірка всіх маршрутів виконана: один `h1`, назви елементів,
підписи полів, атрибути `alt`, видимий фокус і відсутні дублікати ID.

Основний сценарій пройдено клавіатурою: створення товару, додавання в кошик,
зміна кількості та видалення.

axe DevTools: перевірка ще не виконана студентом. Цей пункт слід завершити
на кожному маршруті до оголошення Кроку 8 повністю виконаним.

## Розгортання

Для деплою на Vercel у налаштуваннях проекту потрібно задати
`VITE_API_BASE_URL=https://dummyjson.com`. Конфігурація `vercel.json`
перенаправляє внутрішні маршрути на `index.html`.

Публічна адреса Vercel: не вказана.
