import { createYield } from "typescript";

describe("Send Friend Request", () => {
  const emailSend = "fitmate.claujuliz@gmail.com";
  const passSend = "testPassword.1234";
  const emailAccept = "lisa.zaburunova@gmail.com";
  const passAccept = "testPassword.1234";
  //!!!!!!ENGLISH VERSION IS OBLIGATORY!!!!!! to find the buttons
  it("send friend request", () => {
    cy.login(emailSend, passSend);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Search for Fitfriend
    cy.contains("label", "Search FitFriends and GymGroups").click();
    cy.get("input[name=label-user-name]").type("Luisa");
    cy.contains("button", "Luisa Herbert").click();
    cy.url().should("include", "public-profile/LuisaHerbert");
    //Send Friend Request
    cy.contains("button", "Connect").click();
    //Check if Friend Request Request Send
    cy.contains("button", "Pending");
  });
  it("accept friend request", () => {
    cy.login(emailAccept, passAccept);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Click on Notification Tab
    cy.contains("button", "Notifications").click();
    //Check if Friend Request Notification is here
    cy.contains("p", "fitfrienduser");
    //Accept Friend Request
    cy.get("[alt=checkWhite]").click();
    //Check if Friend is in Fitfriendslist
    cy.contains("button", "Connections").click();
    cy.get("[alt=friends]").click();
    cy.url().should("include", "friendslist");
    cy.contains("p", "fitfrienduser");
    //Check if Friend is in Connectionslist in Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    cy.contains("p", "fitfrienduser");
  });
  it("Remove request again", () => {
    cy.login(emailSend, passSend);
    //Go to Profile
    cy.contains("button", "Profil").click();
    cy.url().should("include", "profile");
    //Search for Fitfriend
    cy.contains("label", "Search FitFriends and GymGroups").click();
    cy.get("input[name=label-user-name]").type("Luisa");
    cy.contains("button", "Luisa Herbert").click();
    cy.url().should("include", "public-profile/LuisaHerbert");
    //Send Friend Request
    cy.contains("button", "Remove").click();
    //Check if Friend Request Request Send
    cy.contains("button", "Connect");
  });
});
