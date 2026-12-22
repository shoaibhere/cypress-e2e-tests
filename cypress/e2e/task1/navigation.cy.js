/// <reference types="cypress" />

// Task 1 - Navigation tests (2). Each uses cy.visit(), cy.get() and cy.should().
describe('Task 1 - Navigation', () => {
  beforeEach(() => {
    // Log in with an explicit cy.visit() so each test starts on the products page.
    cy.visit('/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Navigation Test 1: clicking a product opens its detail page', () => {
    // Capture the product name, click it, and assert the detail page matches.
    cy.get('.inventory_item_name').first().then(($product) => {
      const name = $product.text();
      cy.wrap($product).click();

      cy.url().should('include', '/inventory-item.html');
      cy.get('.inventory_details_name').should('have.text', name);
    });
  });

  it('Navigation Test 2: visit Products then Cart in sequence', () => {
    // Page 1: products.
    cy.get('.title').should('have.text', 'Products');

    // Page 2: cart.
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });
});
