/// <reference types="cypress" />

// Task 1 - Login tests (3). Each uses cy.visit(), cy.get() and cy.should().
describe('Task 1 - Login', () => {
  beforeEach(() => {
    // beforeEach hook: visit the login page before every test in this file.
    cy.visit('/');
  });

  it('Login Test 1: valid credentials land on the products page', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('Login Test 2: an incorrect password shows an error message', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password');
    cy.get('#login-button').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });

  it('Login Test 3: empty fields show a validation message', () => {
    // Click login without entering anything.
    cy.get('#login-button').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required');
  });
});
