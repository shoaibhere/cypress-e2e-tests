// Custom Cypress commands (Task 2).

/**
 * Logs in to saucedemo. Defaults to the standard happy-path user so tests can
 * call cy.login() with no arguments, or pass explicit credentials.
 *
 *   cy.login();                                  // standard_user / secret_sauce
 *   cy.login('standard_user', 'secret_sauce');   // explicit
 */
Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  cy.visit('/');
  cy.get('#user-name').clear().type(username);
  cy.get('#password').clear().type(password);
  cy.get('#login-button').click();
});
