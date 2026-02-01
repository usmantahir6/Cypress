describe('Dailog Box', () => {


it.skip('Form', () => {
    cy.on('uncaught:exception', () => false)

cy.visit('https://www.globalsqa.com/demo-site/dialog-boxes/');


cy.get('.demo-frame')                      //Manually selecting
  .its('0.contentDocument.body')
  .should('not.be.empty')
  .then(cy.wrap)
  .find('#create-user')
  .click()


cy.get('.demo-frame')
  .its('0.contentDocument.body')
  .should('not.be.empty')
  .then(cy.wrap)
  .find('#name')
  .clear()
  .type('Usman Tahir')


  cy.get('.demo-frame')
  .its('0.contentDocument.body')
  .then(cy.wrap)
  .find('#email')
  .clear()
  .type('usman.devoxtechnologies@gmail.com')


  cy.get('.demo-frame')
  .its('0.contentDocument.body')
  .then(cy.wrap)
  .find('#password')
  .clear()
  .type('Test@123')


  cy.get('.demo-frame')
  .its('0.contentDocument.body')
  .then(cy.wrap)
  .contains('button', 'Create an account')
  .should('be.visible')
  .click()

})





  it.skip('Form', () => {

    cy.on('uncaught:exception', () => false)

    cy.visit('https://www.globalsqa.com/demo-site/dialog-boxes/');

    cy.get('.demo-frame').eq(0)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .find('#create-user')
      .click();

    cy.get('.demo-frame').eq(0)                 // select first iframe
      .its('0.contentDocument.body')             // access iframe body
      .should('not.be.empty')                   // wait until body is loaded
      .then(cy.wrap)                           // wrap so Cypress can chain
      .find('#name')
      .clear()                               // find your input inside iframe
      .type('Usman Tahir');                 // type your name

    cy.get('.demo-frame').eq(0)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .find('#email')
      .clear()
      .type('usman.devoxtechnologies@gmail.com');

    cy.get('.demo-frame').eq(0)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .find('#password')
      .clear()
      .type('Password123!');

    cy.get('.demo-frame').eq(0)
      .its('0.contentDocument.body')
      .then(cy.wrap)
      .contains('button', 'Create an account')
      .should('be.visible').click();

  })

  it.skip('Message Box', () => {
    cy.on('uncaught:exception', () => false)

    cy.visit('https://www.globalsqa.com/demo-site/dialog-boxes/');
    cy.get('[id="Message Box"]').click();  // safest way
    cy.contains('button', 'Ok').should('be.visible').click();


  })


  it('Confirmation Box', () => {
    cy.on('uncaught:exception', () => false)

    cy.visit('https://www.globalsqa.com/demo-site/dialog-boxes/');
    cy.get('#Confirmation\\ Box').click();               // Using the ID
    //cy.contains('li', 'Confirmation Box').click();       // Using the text content
         // we can go to Confirmation box by using "ID" and "Text"
    cy.contains('button', 'Cancel').click();

  })


})