import { login } from './loginFunction';

Cypress.Commands.add('login', (email, password) => {
  login(email, password);
});
