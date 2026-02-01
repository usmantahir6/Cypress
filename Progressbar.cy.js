describe('Progress Bar',() => {

it('Progress Bar', () => {
    cy.on('uncaught:exception', () => false)

cy.visit('https://www.globalsqa.com/demo-site/progress-bar/');
cy.contains('li', 'Download Manager').click();
// using iframe
cy.get('iframe.demo-frame').then($iframe => {
  cy.wrap($iframe.contents().find('body'))
    .contains('button', 'Start Download')
    //.click();
    body.contains('button', 'Close', { timeout: 20000 })
        .should('be.visible')
        .click();

    
});



})

})