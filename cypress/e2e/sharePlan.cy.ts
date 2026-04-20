
describe("Share plan", () => {
  const emailSend = "fitmate.claujuliz@gmail.com";
  const passSend = "testPassword.1234";
  const emailRecive = "claudia.lutnik@gmx.at";
  const passRecive = "testPassword.1234";
  //!!!!!!ENGLISH VERSION IS OBLIGATORY!!!!!! to find the buttons
  it('select plan and share with other user', () => {
    cy.login(emailSend, passSend);
   
    //Select workout
    cy.contains("Test").click();
    cy.url().should("include", "plan");
    //select plan to share
    cy.get("[alt=action]").click();
    cy.contains("div", "Share Plan").click();
    cy.url().should("include", "share-plan");
    // search for other user
    cy.contains("label", "With whom?").click();
    cy.contains("option", "@fit_clau");
    // select user
    cy.contains("button", "@fit_clau").click();

    // share plan
    cy.contains("button", "Share Plan").click();
    cy.contains("h2", "Congrats!");
    // success
    cy.contains("button", "Close").click();
    cy.url().should("include", "plan");
  })

  it('get notification about shared plan', () => {
    cy.login(emailRecive, passRecive); 
   
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    
    //Go to Notification tab
    cy.contains("button", "Notifications").click();
    //Check if notification about shared plan exists
    cy.contains("p", "Test");
  })
 
})