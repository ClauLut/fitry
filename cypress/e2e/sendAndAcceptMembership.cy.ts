import { createYield } from "typescript";

describe("Send Friend Request", () => {
  const emailSendFitfriend = "fitmate.claujuliz@gmail.com";
  const passSend = "testPassword.1234";
  const emailAcceptGymGroup = "fitry.app@gmail.com";
  const passAccept = "testPassword.1234";
  //!!!!!!ENGLISH VERSION IS OBLIGATORY!!!!!! to find the buttons
  it("send membership request to gymgroup", () => {
    cy.login(emailSendFitfriend, passSend);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Search for a Gymgroup
    cy.contains("label", "Search FitFriends and GymGroups").click();
    cy.get("input[name=label-user-name]").type("FitWorld GmbH");

    cy.url().should("include", "public-gymgroup-profile/FitWorld");
    //Send Membership Request
    cy.contains("button", "Request").click();
    //Check if Membership Request Send
    cy.contains("button", "Leave");
  });
  it("accept membership request from fitfriend", () => {
    cy.login(emailAcceptGymGroup, passAccept);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Click on Notification Tab
    cy.contains("button", "Notifications").click();
    //Check if membership Request Notification is here
    cy.contains("p", "fitfrienduser");
    //Accept membership Request
    cy.get("[alt=checkWhite]").click();
    //Check if Member is in Memberlist
    cy.contains("button", "Members").click();
    cy.contains("p", "fitfrienduser");
  });
  it("remove membership", () => {
    cy.login(emailSendFitfriend, passSend);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Search for a Gymgroup
    cy.contains("label", "Search FitFriends and GymGroups").click();
    cy.get("input[name=label-user-name]").type("FitWorld GmbH");

    cy.url().should("include", "public-gymgroup-profile/FitWorld");
    //Send Membership Request
    cy.contains("button", "Leave").click();
  });
});
