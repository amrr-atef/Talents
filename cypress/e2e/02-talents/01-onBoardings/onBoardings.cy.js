/// <reference types="cypress" />

describe('Regression - Search bar',()=>{
    let userData;
    let firstName;

    before(() => {
      cy.fixture('login-data').then((data) => {
        userData = data;
      });

      cy.fixture('responseData.json').then((data) => {

        const steps = data.steps || [];
        const contractDetailsStep = steps.find(step => step.slug === "contract-details");
        const firstNameComponent = contractDetailsStep.components.find( contract => contract.uniqueIdentifier === "candidate-first-name");
            firstName = firstNameComponent.value;
        });
    });

    beforeEach(() => {
      cy.login(userData.validUser.email, userData.validUser.password);
      cy.get('[data-testid="MenuIcon"]').click();
      cy.get('[data-cy="sidebar-talents-link"]').click();
      cy.get(':nth-child(1) > .sc-lmsKoi').click()
      cy.contains('button', 'Onboardings',{timeout:10000}).should('be.visible').click();
      cy.get('input[placeholder="Search for talent"]').type(firstName);
    });

    it('Check that the search bar retrieves the correct data',()=>{

        cy.get('[data-cy="talents-name-cell"]').first().should('contain', firstName);
    })

    it('check that the new talent have correct data',()=>{

        cy.get('[data-cy="talents-name-cell"]').first().should('contain', firstName).click();
        cy.intercept('https://apigw-beta.workmotion.com/employees/**').as('getProfile')
        cy.wait('@getProfile',{timeout:15000}).then((response)=>{
            const profile = response.response.body
            
            cy.fixture('responseData.json').then(responseData =>{
                expect(firstName).to.equal(profile.firstName);
            })
        })
    })
})