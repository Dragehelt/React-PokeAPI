// E2E TESTING

/// <reference types="cypress" />

describe("home", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("shows a welcome message", () => {
    cy.get("h1").should("have.text", "Welcome to the PokeAPI Project");
  });

  it("should play in a loop", () => {
    cy.get("video").should("have.attr", "loop");
  });

  it("should always play", () => {
    cy.get("video").should("have.attr", "autoplay");
  });
});
