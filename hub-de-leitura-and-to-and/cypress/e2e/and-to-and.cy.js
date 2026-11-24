///<reference types="cypress"/>
import { faker, Sex } from "@faker-js/faker";
describe("Funcionalidade: Testes", () => {
  beforeEach(() => {
    cy.visit("register.html");
  });

  it("Deve executar todos os testes com sucesso", () => {
    let email = `teste${Date.now()}@teste.com`;
    cy.get("#name").type("Ronimarcos Batista");
    cy.get("#email").type(email);
    cy.get("#phone").type("33999258471");
    cy.get("#password").type("Ronieg123");
    cy.get("#confirm-password").type("Ronieg123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    cy.url().should("include", "dashboard");
  });

  it("Deve preencher cadastro usando comandos customizados ", () => {
    let email = `teste${Date.now()}@teste.com`;
    cy.loginCadastro(
      "Ronimarcos Batista",
      email,
      "33999258471",
      "Ronieg123",
      "Ronieg123",
    );
    cy.url().should("include", "dashboard");
  });
});
