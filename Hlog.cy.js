
describe ('Hotel Admin login explore  whole account and log out',()=>{
    const Email = 'adammilne2050+devox4u@gmail.com';
    const Password = 'Password123!';


    it ('Login To Application',()=>{

cy.visit('https://portal.dev.staygohotel.com/');
    cy.get('[name="email"]').should('be.visible').type(Email);
    cy.get('[name="password"]').should('be.visible').type(Password);
    cy.get('.inline-flex > .flex').click();

    cy.get('.pl-6').title('contain','Dashboard')
    cy.get('.pl-6').should('contain','Tours')

    // to open booking page
    cy.get('#hotel-nav-bookings-btn > span').click();
    cy.get('.gap-4').should('contain','Bookings')
    cy.get('.items-end').should('be.visible').click();
    cy.get('#search-reference').type('KIN-2CZSG2{enter}')
    cy.get('.items-end > .border').should('be.visible').click();
    cy.contains('Upcoming').click();
    cy.contains('No-Shows').click();



    // to open tour page
    cy.get('#hotel-nav-tours-btn').click();
    cy.get('.text-3xl').should('contain','Tours Management')
    cy.get('#radix-_r_26_-trigger-tours').should('be.visible').click();
    cy.get('#radix-_r_26_-trigger-transfers').should('be.visible').click();
    cy.get('#radix-_r_2a_-trigger-wellness').should('be.visible').click();
    cy.get('#hotel-tours-search-btn').should('be.visible').click();
    cy.get('.gap-3 > .relative > .w-full').type('Punjab{enter}')

    // to open Event Page
    cy.get('#hotel-nav-events-btn > span').click();
    cy.get('.text-2xl').should('contain','Events Management')
    cy.get('.inline-flex > .hidden').should('be.visible').click();
    cy.get('.gap-3 > .relative > .w-full').type('Gambler{enter}')
    cy.contains('Upcoming').click();
    cy.contains('Past').click();

    // to open Analytics Page
    cy.get('#hotel-nav-analytics-btn').click();
    cy.contains('Analytics', { timeout: 10000 }).should('be.visible');
    cy.contains('QR Code Scans', { timeout: 10000 }).should('be.visible');
    cy.contains('Bookings by Tour', { timeout: 10000 }).should('be.visible');


    // to open QR code
    cy.get('#hotel-nav-qr-code-btn > span').click();
    cy.contains('Hotel Information',{timeout:10000}).should('be.visible')
    cy.get('.inline-flex').click();
    cy.contains('Digital Use',{timeout:10000}).should('be.visible');

    // to open Payments page
    cy.get('#hotel-nav-payments-btn > span').click();
    //cy.get('.bg-card').click();
    cy.contains('Bank Name',{timeout:10000}).should('be.visible').click();
    cy.get('.grid-cols-1 > :nth-child(2) > .text-sm').type('Al-Falah Bank') 
    cy.get('.space-y-6 > :nth-child(2) > .items-center').type('Khayabanay Jianah Road Lahore')
    cy.get('.inline-flex').click();

    // to open Settings
    cy.get('#hotel-nav-settings-btn').click();
    //cy.get('.space-y-3 > .flex-col').should('contain','Password')
    cy.contains('Password', { timeout: 5000 }).should('be.visible').click();
    //cy.get(':nth-child(7) > .space-y-4 > .flex > .inline-flex').click();

    cy.get('#hotel-nav-dashboard-btn > span').click();

    // to log out       from both ways we can logout.
    // cy.get('#radix-_r_74_').click();
    // cy.contains('Logout', { timeout: 10000 }).should('be.visible').click();

   cy.contains('Kingston',{timeout:10000}).click(); 
   cy.contains('Logout').click();  


    })

})