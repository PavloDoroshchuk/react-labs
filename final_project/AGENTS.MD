# Project instructions: product catalogue

## How to work

- Do one step at a time. After each step, stop, list the changed files, explain the decisions and wait for approval.
- A step is done only when its "Done when" line is true and `npm run lint` and `npm run format:check` pass.
- Keep the code simple enough for a student to explain. Ask before adding any dependency not listed here.
- Never claim something was tested if it was not.
- Suggest a commit message after each step.

## Stack

React, Vite, TypeScript (strict), React Router, React Hook Form, Zod, ESLint, Prettier. Deploy to Vercel. Separate GitHub repository, not `react-labs`.

## Data

API: https://dummyjson.com/docs/products. No secret keys. The base URL comes from a `VITE_` variable.

Writes are simulated: the server saves nothing. Therefore:

- Store added, edited and deleted products in localStorage and merge them over API data.
- Give each added product a unique local id, because the API's returned id is not reliable for this.
- Do not send GET, PUT, PATCH or DELETE requests for locally added products.
- A deleted product stays hidden in the list and on its direct URL.
- Change local data only after the request succeeds.

## Routes

| Route                | Page                                    |
| -------------------- | --------------------------------------- |
| `/`                  | List with search                        |
| `/products/new`      | Create form                             |
| `/products/:id`      | Details, edit link, delete, add to cart |
| `/products/:id/edit` | Edit form                               |
| `/cart`              | Cart                                    |
| `*`                  | Not found                               |

## Rules

- Requests live only in an API module, never inside components.
- Every request made in `useEffect` is cancelled with `AbortController`.
- Every data view has loading, error with retry, and empty states.
- Components receive data through props. Lists use stable keys.
- Shared state (cart, local product changes) uses Zustand stores.
- Custom hooks must remove real duplication.
- Accessibility from the start: semantic HTML, labels, visible focus, full keyboard use. Invalid fields have `aria-invalid` and `aria-describedby`.

## Steps

1. **Setup.** Vite project, ESLint, Prettier with a `format:check` script, `.env.example`, `vercel.json` rewriting all paths to `/index.html`. _Done when:_ the empty app is live on Vercel.
2. **Routing and layout.** Header, all routes with placeholders, 404. _Done when:_ refreshing an inner URL on Vercel works.
3. **Reading.** API module, data hook, list, search, details, page titles. _Done when:_ all states work and fast navigation shows no stale data.
4. **Local changes store.** Zustand store, persist middleware, localStorage, merge logic. _Done when:_ changes survive a refresh and broken stored data does not crash the app.
5. **Create and edit.** One shared form, Zod schema, success and server error messages. _Done when:_ POST and PUT or PATCH work and invalid input is not sent.
6. **Delete.** Confirmation step, success and error feedback. _Done when:_ the deleted product stays gone after refresh.
7. **Cart.** Zustand cart store, add, change quantity, remove, counter in the header. _Done when:_ header and cart page always agree.
8. **Accessibility check.** _Done when:_ the student has run axe DevTools on every route with no violations and completed the main flow by keyboard.
9. **README.** What the app does, how to run it, Vercel URL, component tree and data flow as Mermaid `flowchart TD`, summary of work, axe result, record of AI use. _Done when:_ both diagrams render on GitHub and match the code.
10. **Zustand** Shared state uses Zustand

This step overrides AGENTS.md wherever it mentions Context or useReducer.

Add Zustand as an approved dependency.
Use two stores: one for the cart (used in step 7) and one for local product changes (used in steps 4 to 6).
Keep the existing data rules. Save both stores to localStorage with the persist middleware, and handle broken stored data without crashing.
Components select only the state they need.
Keep form values in React Hook Form and one-component state in useState.
Update AGENTS.md: the shared state rule, steps 4 and 7, and the data flow diagram.
Do not build any features yet. Stop and explain the changes.

## Planned component tree

```mermaid
flowchart TD
  App --> Header
  App --> ProductsPage
  App --> ProductPage
  App --> ProductFormPage
  App --> CartPage
  App --> NotFoundPage
  ProductsPage --> ProductList --> ProductItem["ProductItem × N"]
  ProductFormPage --> ProductForm
  CartPage --> CartItem["CartItem × N"]
```

## Planned data flow

```mermaid
flowchart TD
  Cart[("CartStore")] -- count --> Header
  Cart -- items --> CartPage
  ProductPage -- "dispatch added" --> Cart
  CartPage -- "dispatch changed, removed" --> Cart
  Changes[("ProductChangesStore")] -- changes --> ProductsPage
  Changes -- changes --> ProductPage
  ProductFormPage -- "dispatch created, updated" --> Changes
  ProductPage -- "dispatch deleted" --> Changes
```
