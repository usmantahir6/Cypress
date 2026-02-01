describe('Alert Box',() => {

it('Simple Alert Box', () => {
    cy.on('uncaught:exception', () => false)

// cy.visit('https://www.globalsqa.com');
// cy.visit('https://www.globalsqa.com/demo-site/alertbox/');
// cy.contains('li', 'Simple Alert Box').should('be.visible').click();
// cy.contains('li', 'Confirmation Box').should('be.visible').click();
// cy.contains('li', 'Prompt Box').should('be.visible').click();

// Through both ways we can run this alert box test 
// Because IDs with spaces are invalid in CSS selectors, Cypress can’t use #Simple Alert Box directly.

// So use the visible text:

// cy.contains('li', 'Simple Alert Box')
//   .click()


// ✔ Most reliable
// ✔ Easy to read
// ✔ Not broken by spaces

cy.visit('https://www.globalsqa.com');
cy.get('#menu-item-2822 > [href="https://www.globalsqa.com/testers-hub/"] > span').trigger('mouseover');
cy.get('#menu-item-2823 > .no_border > :nth-child(1)').trigger('mouseover');
cy.contains('a', 'AlertBox').click({ force: true })
cy.contains('li', 'Simple Alert Box').should('be.visible').click();
cy.contains('li', 'Confirmation Box').should('be.visible').click();
cy.contains('li', 'Prompt Box').should('be.visible').click();




})


})