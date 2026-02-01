describe('Mouse Operations',()=>{

    it('Mouse Hover',()=>{

       cy.visit('https://naveenautomationlabs.com/opencart/')
       cy.get('.nav > :nth-child(1) > .dropdown-toggle').trigger('mouseover').click


    })
})