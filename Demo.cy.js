describe('Demo Practice', () => {

  const Email = 'visual_user';
    const Password = 'secret_sauce';

  it('passes', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').should('be.visible').type(Email);
    cy.get('[data-test="password"]').should('be.visible').type(Password);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('be.visible').click();
    cy.get('[data-test="shopping-cart-badge"]').click();
    cy.wait(2000);
    cy.get('[data-test="continue-shopping"]').click();
    cy.get('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    cy.get('[data-test="shopping-cart-badge"]').click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    cy.get('[data-test="continue-shopping"]').click();
    cy.get('[data-test="product-sort-container"]').select('hilo')
    cy.get('[data-test="shopping-cart-badge"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('Usman');
    cy.get('[data-test="lastName"]').type('Tahir');
    cy.get('[data-test="postalCode"]').type(5600);
    cy.get('#continue').click()
    cy.get('[data-test="finish"]').click()
    cy.url().should('include', 'checkout-complete')
    cy.wait(2000);
    cy.get('[data-test="back-to-products"]').click();
    cy.get('#react-burger-menu-btn').should('be.visible').click();
    cy.get('[data-test="logout-sidebar-link"]').click();
    

  })
})