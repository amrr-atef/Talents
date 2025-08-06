/// <reference types="cypress" />


describe('Login - Regression',()=>{

    beforeEach(()=>{
        cy.visit('https://beta.workmotion.com/')
    })

    it('Check that user will login with valid credentials',()=>{
        cy.intercept('**/oauth2/default/v1/token').as('getToken');
        cy.get('#email').type('avengers.engineering+hr1@workmotion.com');
        cy.get('#password').type('DummyPass.12');
        cy.get('[data-cy="login-login-btn"] > .sc-khLCKb').click();
        cy.wait('@getToken').its('response.statusCode').should('eq', 200);
    })

    it('check that user will not login using no credentials',()=>{
        cy.get('[data-cy="login-login-btn"]').click();
        cy.get('#email-helper-text > .MuiTypography-root').should('have.text', 'Email is required');
        cy.get('#password-helper-text > .MuiTypography-root').should('have.text', 'Password is required');
    })

    it('check that user will not login using invalid credentials',()=>{
        cy.get('#email').type('test');
        cy.get('#password').type('1');
        cy.get('[data-cy="login-login-btn"]').click();
        cy.get('#email-helper-text > .MuiTypography-root').should('have.text', 'Please enter a valid email');
    })

    it('check that user will not login using invalid credentials (2)',()=>{
        cy.get('#email').type('test@workmotion');
        cy.get('#password').clear('1');
        cy.get('#password').type('1');
        cy.get('[data-cy="login-login-btn"] > .sc-khLCKb').click();
        cy.get('.MuiTypography-root').should('have.text', 'Please enter a valid email');
    })

    it('check that user will not login using invalid credentials (3)',()=>{
        cy.intercept('**/api/v1/authn').as('getAuth');
        cy.get('#email').type('avengers.engineering+hr1@workmotion.com');
        cy.get('#password').type('1');
        cy.get('[data-cy="login-login-btn"] > .sc-khLCKb').click();
        cy.get('p.sc-eUdMsg.kdcZii').should('have.text', 'The email and / or the password you entered is invalid');
        cy.wait('@getAuth').its('response.statusCode').should('eq', 401);
    })


    it('[mock] check that while login using invalid credentials an error message will be shown', () => {
        cy.intercept('**/api/v1/authn').as('getAuth');

        cy.fixture('invalid-login').then((user) => {
          cy.get('#email').type(user.email);
          cy.get('#password').type(user.password);
          cy.get('[data-cy="login-login-btn"]').click();
          cy.get('p.sc-eUdMsg.kdcZii').should('have.text', 'The email and / or the password you entered is invalid');
          cy.wait('@getAuth').its('response.statusCode').should('eq', 401);
        });
    });
})