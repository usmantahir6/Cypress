describe('Date Picker',() => {

it('Simple Date Picker', () => {
    cy.on('uncaught:exception', () => false)

cy.visit('https://www.globalsqa.com');
cy.get('#menu-item-2822 > [href="https://www.globalsqa.com/testers-hub/"] > span').trigger('mouseover');
cy.get('#menu-item-2823 > .no_border > :nth-child(1)').trigger('mouseover');
cy.contains('a', 'DatePicker').click({ force: true });
cy.contains('li', 'Simple Date Picker').should('be.visible').click();
cy.get('.resp-tab-content-active > p > .demo-frame')
.should('be.visible').click()
.type("01/28/2026");

cy.wait(2000);
cy.get('#DropDown\ DatePicker').should('be.visible').click();

})


})