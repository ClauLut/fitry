describe('Sign In', () => {
  const email = "fitry.app@gmail.com";
  const pass = "testPassword.1234"
  it('opens splash-screen', () => {
    cy.visit('http://localhost:8080')
    cy.contains("Get started for free!").click();
    cy.get("input[name=input-email]").type(email);
    cy.get("input[name=input-password]").type(pass);
    cy.contains("button", "Sign In").click();
    cy.url().should("include", "training");
  })
})