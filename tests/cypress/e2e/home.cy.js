/// <reference types="cypress" />

describe("home", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("shows a welcome message", () => {
    cy.get("h1").should("have.text", "Welcome to the PokeAPI Project");
  });
});
