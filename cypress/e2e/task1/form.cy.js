/// <reference types="cypress" />

// Task 1 - Form test (1): complete the checkout form and assert confirmation.
describe('Task 1 - Form (checkout)', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
  });

  it('Form Test 1: completing the checkout form confirms the order', () => {
    // Add an item and open the cart.
    cy.get('.inventory_item button').first().click();
    cy.get('.shopping_cart_link').click();
    cy.get('#checkout').click();

    // Fill out the checkout form.
    cy.get('#first-name').type('Shoaib');
    cy.get('#last-name').type('Akhter');
    cy.get('#postal-code').type('54000');
    cy.get('#continue').click();

    // Overview page, then finish the order.
    cy.get('.title').should('have.text', 'Checkout: Overview');
    cy.get('#finish').click();

    // Confirmation.
    cy.get('.complete-header')
      .should('be.visible')
      .and('contain.text', 'Thank you for your order');
  });
});
