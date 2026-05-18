# Sembark Frontend React JS Assignment

A basic e-commerce web application built from the assignment screenshot. Users can browse products, filter/sort by category through API calls, view product details, add/remove cart items, and see cart totals.

## Tech Stack

- Create React App
- React 18
- TypeScript
- React Router
- React Context API for cart state
- Cypress for E2E page testing
- Platzi Fake Store API: `https://api.escuelajs.co/api/v1`

## Features Implemented

### Home Page / Product Listing

- Product grid with title, price, category, and thumbnail.
- Each product links to `/product/:id/details`.
- Category filters support multiple selections.
- Sorting supports price and title order.
- Filter and sort state is stored in the URL query string, so it survives refresh, browser back/forward navigation, and shareable links.
- Product data is refetched from the API whenever filters change.

### Product Detail Page

- Dynamic route: `/product/:id/details`.
- Product data is fetched dynamically by ID from the API.
- Displays image, title, description, price, category, and an Add to Cart button.
- Includes a back-to-home link.

### Cart

- Users can add items from the Product Detail Page.
- Users can remove/decrease items in the Cart page.
- Footer displays total cart value and total number of cart items.
- Cart state persists in `localStorage`.

### Navigation

- Header navigation between Home and Cart.
- Product Detail Page includes a Back to Home link.

### Responsiveness and Accessibility

- Mobile-responsive layout using grid and flexible inline styles.
- Uses semantic elements such as `header`, `nav`, `main`, `footer`, `section`, `article`, `fieldset`, and `legend`.
- Images have meaningful `alt` text.

### Testing

- Cypress E2E tests cover:
  - Loading products.
  - Opening a detail page.
  - Adding to cart.
  - Filter persistence through URL and refresh.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-github-repository-link>
cd sembark-assignment
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

```bash
npm start
```

The app will run at:

```bash
http://localhost:3000
```

### 4. Run Cypress Tests

Start the app first:

```bash
npm start
```

Then in another terminal, run:

```bash
npm run cypress:open
```

or run tests headlessly:

```bash
npm run cypress:run
```

### 5. Build for Production

```bash
npm run build
```


## AI Tool Disclosure

AI assistance was used for syntax lookup, project scaffolding guidance, and debugging suggestions. The implementation decisions, requirement interpretation, and final code structure were reviewed and adjusted logically for the assignment requirements.
