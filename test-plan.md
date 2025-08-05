# Test Plan

**Project Title:** Secure Login Form Quality Assurance  
**Prepared By:** Sanjay Gonsalves  
**Date:** July 28, 2025
**Target URL:** http://the-internet.herokuapp.com/login

---

## Overview:

This project focuses on validating the functionality, usability, performance, and security of a publicly available login form at:
http://the-internet.herokuapp.com/login

The login form allows users to enter a username and password. If the input is correct, access is granted to a secure area. If incorrect, the system displays an error message.

---

## 1. Objective

- Analyze functional and non-functional requirements.
- Perform exploratory and scripted manual testing.
- Identify and report defects effectively.
- Demonstrate basic UI test automation using a preferred framework.
- Summarize findings and reflect on the QA mindset.

---

## 2. Functional Requirements

- The system must allow users to input a username and password.
- Users must be authenticated using a predefined set of valid credentials.
- Incorrect login attempts should display an appropriate error message.
- Password input must be masked for security.
- Successful login should redirect the user to a secure area with a confirmation message.
- A logout option should be present after successful login.

---

## 3. Non-Functional Requirements

### Usability

- Error messages should be clearly visible and user-friendly.
- The login form must be intuitively laid out and easy to use.
- Tab navigation should follow the order: Username → Password → Login button.

### Performance

- Login should complete in less than 2 seconds under normal conditions.
- The page should fully load within 1 second on standard broadband.
- UI elements (inputs, button) should respond to user interactions (clicks, typing) without delay (>200ms).

### Security

- Password input must be hidden (masked) from view.
- The application should reject script injection in input fields.
- No sensitive data should appear in the URL after login.

### Compatibility

- The form must work in Chrome, Firefox, Safari, and Edge.
- UI should render properly on desktop and mobile browsers.
- Layout and functionality should remain stable across common screen sizes.

---

## 4. Scope

- Testing will be performed from the perspective of a regular end user (non-admin).
- Manual testing of the login functionality, covering both positive and negative scenarios.
- Exploratory testing to identify usability issues, edge cases, and unexpected behaviors.
- Basic UI automation for a critical positive login path using provided credentials.
- Defect logging and documentation based on observed issues.
- Final report summarizing testing outcomes, observations, and recommendations.

---

## 5. Testing Approach

- **Type of Testing:** Manual black-box testing.
- **Focus Areas:**
  - Verify that the username and password fields accept input correctly, enforce character limits, and handle special characters.
  - Test login behavior with valid credentials (successful authentication) and invalid credentials (error response).
  - Confirm that appropriate messages appear for success (e.g., "You logged into a secure area!") and failure (e.g., "Your username is invalid!").
  - Ensure the login form renders and functions consistently across major browsers (Chrome, Edge, Opera).
  - Check that the password input is masked, and inputs do not allow script injection.

---

## 6. Key Test Deliverables

- Test Plan (.md)
- Exploratory observations (.txt)
- Manual test cases (.txt, .md, or .csv)
- Automation script (.js)
- Defect report (.md or .txt)
- Project Summary (README)
- Vending machine test strategy (.txt)

---

## 7. Resources

- Testing URL: http://the-internet.herokuapp.com/login
- Tools: Browser (Chrome, Edge, Opera), Automation(Playwright), JIRA
- Deliverables: Text/CSV & .md files, automation script, and final README

---

## 8. Credentials for testing:

- Valid Username: tomsmith
- Valid Password: SuperSecretPassword!
- All other combinations result in an invalid login error.

---

## 9. Assumptions

- Only one valid user account is provided:
  - Username: `tomsmith`
  - Password: `SuperSecretPassword!`
- No CAPTCHA or two-factor authentication is implemented.
- No account lockout after multiple failed attempts.
- No backend database or API validation is required.
- Only UI-facing behavior will be tested.
- Test environment remains stable and accessible during testing.
- SQL injection or other advanced security testing is not required for this project.
- Excessive or malicious input is considered out of scope, as testing is focused on typical regular user behavior.

---

## 10. Summary

This test plan outlines a structured and focused QA approach to validate the login functionality of a secure web form. It ensures coverage of both functional and non-functional requirements, clear deliverables, and scoped effort within a 4-hour time frame.

---
