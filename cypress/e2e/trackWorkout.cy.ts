
describe("Track workout", () => {
  const email = "fitmate.claujuliz@gmail.com";
  const pass = "testPassword.1234";
  
  //!!!!!!ENGLISH VERSION IS OBLIGATORY!!!!!! to find the buttons
  it('select workout and start timer', () => {
    cy.login(email, pass);
   
    //Select plan
    cy.contains("Test").click();
    cy.url().should("include", "plan");

    //Select workout
    cy.contains("Test workout").click();
    cy.url().should("include", "workout");

    //start workout
    cy.contains("button", "START WORKOUT").click();
   
    //check if timer is displayed
    cy.contains(/[0-9]{1,2}:[0-9]{1,2}:[0-9]{1,2}/);
    
    //stop workout
    cy.contains("button", "FINISH WORKOUT").click();
    })
})