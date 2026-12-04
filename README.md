# freshMarket

An online shop for fruit, vegetables and spices, built with Angular. Visitors can browse the catalogue, customers have their own account and cart, and admins manage the products and categories.

Generated with [Angular CLI](https://github.com/angular/angular-cli) version 21.2.31.

## Features

- Product list with search, category filters, sorting by price and pagination
- Product details in a modal, with a quantity selector limited by the stock
- Sign up and login (customer or admin role)
- Cart: add, change the quantity and remove items, with a running total
- Admin only: add, edit and delete products, and manage categories from the dashboard
- A category can't be deleted while products still use it, and category names can be changed without touching the products

## Tech stack

- Angular 21
- Bootstrap 5 and Angular Material (paginator)
- json-server as a fake REST API
- Vitest for unit tests

## Getting started

Install the dependencies:

```bash
npm install
```

The data is stored in `db.json` and served by json-server. Start it in one terminal:

```bash
npx json-server db.json
```

The API runs on `http://localhost:3000`. Then start the app in another terminal:

```bash
ng serve
```

Open `http://localhost:4200/`. The app reloads automatically when you change a file.

## Test accounts

| Role   | Email                 | Password |
| ------ | --------------------- | -------- |
| Admin  | admin@freshmarket.com | admin123 |
| Client | mateo@gmail.com       | mateo123 |

## Data

`db.json` has three collections:

- `products`: name, description, price, unit, `category` (the id of a category), stock and image
- `categories`: name and description
- `users`: name, email, password, role and `cart` (a list of `productId` and `quantity`)

Passwords are stored in plain text because this is a school project with a fake API. Don't do this in a real application.

## Building

```bash
ng build
```

The build output goes to the `dist/` directory.

## Running unit tests

```bash
ng test
```

## Additional resources

[Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
