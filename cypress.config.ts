import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    supportFile: "tests/cypress/support/e2e.ts",
    specPattern: "tests/cypress/e2e/**/*.cy.{js,ts}",
    fixturesFolder: "tests/cypress/fixtures",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});


// e2e: {
//     supportFile: "tests/cypress/support/e2e.ts",
//     specPattern: "tests/cypress/e2e/**/*.cy.{js,ts}",
//     fixturesFolder: "tests/cypress/fixtures",
//   },