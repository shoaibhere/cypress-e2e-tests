/// <reference types="cypress" />

// Task 2 - Assertion practice: three assertion types, each on a different element.
describe('Task 2 - Assertion practice', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('be.visible: the username field is visible', () => {
    cy.get('#user-name').should('be.visible');
  });

  it('have.text: the app logo reads "Swag Labs"', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('have.attr: the login button is a submit input', () => {
    cy.get('#login-button').should('have.attr', 'type', 'submit');
  });
});
