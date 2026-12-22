/// <reference types="cypress" />

// Task 2 - Negative assertions: something does NOT exist / is NOT present.
describe('Task 2 - Negative assertions', () => {
  it('no error message exists before any failed login', () => {
    cy.visit('/');
    cy.get('[data-test="error"]').should('not.exist');
  });

  it('the cart badge does not exist when the cart is empty', () => {
    cy.login(); // custom command
    cy.get('.shopping_cart_badge').should('not.exist');
  });
});
