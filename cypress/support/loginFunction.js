export function login(email, password) {
    cy.visit('https://beta.workmotion.com/');
  
    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('[data-cy="login-login-btn"] > .sc-khLCKb').click();
  }
  