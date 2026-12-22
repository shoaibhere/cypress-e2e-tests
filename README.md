# Part B — Cypress End-to-End Tests

Cypress E2E test suite for **https://www.saucedemo.com** (a public login +
shopping demo app), covering Task 1 (UI functional tests) and Task 2
(assertions, aliases and custom commands).

Login used by the tests: `standard_user` / `secret_sauce`.

## Project layout

```
package.json
cypress.config.js          # baseUrl = https://www.saucedemo.com
cypress/
  e2e/
    task1/                  # Task 1 - UI test suite (kept separate from Task 2)
      login.cy.js           # 3 login tests
      navigation.cy.js      # 2 navigation tests
      form.cy.js            # 1 form (checkout) test
    task2/                  # Task 2 - assertions, aliases, custom commands
      assertions.cy.js      # be.visible / have.text / have.attr
      negative.cy.js        # not.exist
      alias.cy.js           # .as() + @alias
      custom-command.cy.js  # cy.login()
  support/
    commands.js             # custom cy.login() command
    e2e.js                  # loads commands.js before every spec
```

## Setup

Requires Node.js 18+.

```bash
npm install          # installs Cypress and downloads its binary
```

## How to run the tests

| Goal | Command |
|------|---------|
| Run everything (headless) | `npm test`  (or `npx cypress run`) |
| Run only Task 1 | `npm run test:task1` |
| Run only Task 2 | `npm run test:task2` |
| Open the interactive runner | `npm run cy:open` |
| Run one spec | `npx cypress run --spec "cypress/e2e/task1/login.cy.js"` |

## Task 1 — UI Test Suite

Six tests, each using `cy.visit()`, `cy.get()` and `cy.should()`:

- **Login Test 1** — valid credentials land on `/inventory.html` with heading "Products".
- **Login Test 2** — wrong password shows the error "Username and password do not match".
- **Login Test 3** — empty fields show the validation message "Username is required".
- **Navigation Test 1** — clicking a product opens its detail page; URL and heading match.
- **Navigation Test 2** — visit Products then Cart in sequence; each heading asserted.
- **Form Test 1** — complete the checkout form and assert "Thank you for your order".

## Task 2 — Assertions, Aliases & Custom Commands

- **Assertion practice** — three assertion types on three different elements:
  `should('be.visible')`, `should('have.text', 'Swag Labs')`,
  `should('have.attr', 'type', 'submit')`.
- **Negative assertion** — `should('not.exist')` for the error banner before any
  failed login, and for the cart badge when the cart is empty.
- **Alias practice** — `cy.get('#user-name').as('usernameField')`, then reused via
  `cy.get('@usernameField')`.
- **Custom command** — `cy.login()` defined in `cypress/support/commands.js`,
  used instead of repeating the login steps.
- **beforeEach hook** — `login.cy.js`, `assertions.cy.js` and `alias.cy.js` each
  run `cy.visit()` in a `beforeEach()` so it is not repeated per test.

### One thing I found difficult and how I solved it (Task 2 writeup)

The hardest part was the custom command and getting the shared login flow to work
reliably across specs. My first `cy.login()` sometimes failed because the fields
already held text from a previous visit, so the typed credentials were appended
instead of replaced and the login was rejected. I fixed it by calling `.clear()`
before `.type()` inside the command and by giving the command sensible default
arguments so a test can call `cy.login()` with no parameters or pass explicit
credentials. I also learned to assert on the stable `[data-test="error"]` and
`.title` selectors rather than brittle text positions, which made the navigation
and form tests far more dependable. Once the command was robust, replacing the
repeated login steps in several specs with a single `cy.login()` call made the
whole suite much cleaner.

## Status

All 14 tests pass (`npx cypress run` → 7 specs, 14 passing).

> Troubleshooting: if Cypress reports `bad option: --no-sandbox`, your shell has
> `ELECTRON_RUN_AS_NODE=1` set. Run with `env -u ELECTRON_RUN_AS_NODE npx cypress run`.
