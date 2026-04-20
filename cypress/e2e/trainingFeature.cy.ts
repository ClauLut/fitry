import { createYield } from "typescript";

describe("Training Feature", () => {
    const email = "fitry.app@gmail.com";
  const pass = "testPassword.1234";
  //!!!!!!ENGLISH VERSION IS OBLIGATORY!!!!!! to find the buttons
  it('creates complete plan', () => {
    cy.login(email, pass);
    //Create new plan
    cy.contains("button", "Create new Plan").click();
    cy.get("input[name=label-name-plan]").type("Push/Pull");
    cy.contains("button", "Create New Plan").click();
    //Create new workout and add to plan
    cy.contains("button", "Add Workout").click();
    cy.get("input[name=label-name-workout]").type("Push Workout");
    cy.get("textarea[name=label-notes-workout]").type("My new workout");
    cy.contains("button", "Add Workout").click();
    //check if workout is added to the plan
    cy.contains("h1", "Push Workout");
    cy.contains("p", "My new workout");
    //Create new exercise and add to workout
    cy.contains("button", "Add Exercise").click();
    cy.contains("label", "Select exercise or create one...").click();
    //search for exercises with "pla"
    cy.get("input[name=label-exercise-name]").type("pla");
    //show suggestion "Plank" for input "pla"
    cy.contains("option", "Plank");
    cy.contains("button", "Plank").click();
    //select "Plank" option
    cy.get("input[name=label-exercise-name]").should("have.value", "Plank");
    cy.get("textarea[name=label-notes-exercise]").type("My new exercise");
    cy.contains("label", "min").click();
    cy.get("input[name=min-0]").type("8");
    cy.contains("label", "max").click();
    cy.get("input[name=max-0]").type("12");
    cy.contains("label", "kg").click();
    cy.get("input[name=kg-0]").type("20");
    //copy Trainingset
    cy.get("img[alt=copyWhite]").click();
    //check if copied TrainingSet has same value as TrainingSet with index 0
    cy.get("input[name=min-1]").should("have.value", "8");
    cy.get("input[name=max-1]").should("have.value", "12");
    cy.get("input[name=kg-1]").should("have.value", "20");
    cy.contains("button", "Save New Exercise").click();
    //should show workout overview and newly created exercise
    cy.url().should("include", "workout");
    cy.contains("h2", "Plank");
  })
  it("deletes plan in editmode", () => {
    cy.login(email, pass);
    cy.contains("h2", "Push/Pull");
    cy.get("img[alt=action]").click();
    cy.contains("p", "Edit").click();
    cy.get("a").find("h2").get("img[alt=trashWhite]").first().click();
    cy.get("img[alt=checkWhite]").click();
    cy.contains("p", "Currently there aren't any plans...");
  })
})