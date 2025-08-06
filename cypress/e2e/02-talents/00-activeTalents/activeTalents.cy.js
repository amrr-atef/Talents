/// <reference types="cypress" />


describe('Regression - Talents creation ',()=>{
  let userData;

  before(() => {
    cy.fixture('login-data').then((data) => {
      userData = data;
    });
  });

  beforeEach(() => {
    cy.login(userData.validUser.email, userData.validUser.password);
  });

  it('check that user is logged in and on dashboard page', () => {
    cy.url().should('include', '/dashboard');
  });

  it('check that user can add new talent with valid data',()=>{
    const randomNumber = Math.floor(Math.random() * 10000) + 1;
    const testEmail = `test${randomNumber}@test.com`;

    cy.get('[data-testid="AddIcon"]').click();
    cy.intercept('GET', 'https://app.launchdarkly.com/sdk/goals/**').as('getCompanyDetails');
    cy.get('[data-testid="onboarding-hire-option-talent"]',{timeout:7000}).click();
    cy.get('#select-country').click({ force: true });
    cy.get('#select-country').type('Egypt');
    cy.get('div.css-1joffuw-option').contains('Egypt').should('have.text', 'Egypt').click();
    cy.get('[data-cy="country-selection-get-started-btn"]').click();
    cy.get('[data-cy="steps-candidate-first-name-input"]').type(`test${randomNumber}`)
    cy.get('[data-cy="steps-candidate-last-name-input"]').type('joe')
    cy.get('[data-cy="steps-talent-is-local-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-talent-is-senior-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-job-title-input"]').type('test')
    cy.get('[data-cy="steps-job-description-textarea"]').type('test')
    cy.get('[data-cy="steps-employment-type-full-time-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-contract-type-fixed-term-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-start-date-input"] input[aria-label="Choose date"]').click();
    cy.get('.MuiPickersDay-root:not(.Mui-disabled)').contains('26').click()
    cy.get('[data-cy="mui-datepicker-actions-accept"]').click();
    cy.get('[data-cy="steps-end-date-input"] input[aria-label="Choose date"]').click();
    cy.get('button.MuiPickersDay-root').contains('26').click().should('have.text', '26');
    cy.get('[data-cy="mui-datepicker-actions-accept"]').click();
    cy.get('[data-cy="steps-work-from-home-selector-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-eligible-reimbursements-selector-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-continue-btn"]').click()
    cy.get('[data-cy="steps-probation-period-selector-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-continue-btn"]').click()
    cy.get('[data-cy="steps-esop-provided-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('.sc-gtsqUy').click()
    cy.get('.css-1xc3v61-indicatorContainer').click()
    cy.contains('div', 'EGP - Egyptian Pound').click();
    cy.get('[data-cy="steps-salary-gross-salary-localCurrencyInput"]').type('4000')
    cy.get('[data-cy="steps-annual-bonus-selector-no-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()    
    cy.get('[data-cy="steps-variable-bonus-selector-no-radio"]').click()
    cy.get('label[id$="newAllowance-No"]').click();
    cy.get('[data-cy="steps-continue-btn"]').click()
    cy.get('[data-cy="steps-candidate-email-input"]').type(testEmail);
    cy.get('[data-cy="steps-continue-btn"]').click()
    cy.intercept('GET', '**/candidates/applications/v5/*/summary').as('summaryData')
    cy.wait('@summaryData').then((data) => {
      cy.writeFile('cypress/fixtures/responseData.json', data.response.body);
    });
    cy.get('.sc-gtsqUy').click()
    cy.get('[data-cy="steps-finish-btn"]').click()
    cy.get('[data-cy="steps-completed-onboarding-card"]').should('contain.text', 'Thank you for completing the onboarding!');
  })

  it('check that user cant create new talent without setting the start date',()=>{
    cy.get('[data-testid="AddIcon"]').click();
    cy.intercept('GET', 'https://app.launchdarkly.com/sdk/goals/**').as('getCompanyDetails');
    cy.get('[data-testid="onboarding-hire-option-talent"]',{timeout:10000}).click();
    cy.get('#select-country').click({ force: true });
    cy.get('#select-country').type('Egypt');
    cy.get('div.css-1joffuw-option').contains('Egypt').should('have.text', 'Egypt').click();
    cy.get('[data-cy="country-selection-get-started-btn"]').click();
    cy.get('[data-cy="steps-candidate-first-name-input"]').type('test')
    cy.get('[data-cy="steps-candidate-last-name-input"]').type('test')
    cy.get('[data-cy="steps-talent-is-local-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-talent-is-senior-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-job-title-input"]').type('test')
    cy.get('[data-cy="steps-job-description-textarea"]').type('test')
    cy.get('[data-cy="steps-employment-type-full-time-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-contract-type-fixed-term-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-end-date-input"] input[aria-label="Choose date"]').click();
    cy.get('button.MuiPickersDay-root').contains('19').click().should('have.text', '19');
    cy.get('[data-cy="mui-datepicker-actions-accept"]').click();
    cy.get('[data-cy="steps-work-from-home-selector-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-eligible-reimbursements-selector-yes-radio"] > .MuiButtonBase-root > .PrivateSwitchBase-input').click()
    cy.get('[data-cy="steps-continue-btn"]').click()
    cy.get('.sc-iHGNWf').should('have.text', 'Contract start date field is required');

  })


})