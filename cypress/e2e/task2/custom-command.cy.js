/// <reference types="cypress" />

// Task 2 - Custom command: use cy.login() (defined in cypress/support/commands.js)
// instead of repeating the login steps by hand.
describe('Task 2 - Custom command', () => {
  it('logs in using the default cy.login() command', () => {
    cy.login();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('logs in with explicit credentials passed to the command', () => {
    cy.login('standard_user', 'secret_sauce');

    cy.get('.title').should('be.visible').and('have.text', 'Products');
  });
});
