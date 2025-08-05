# Title

**GitHub Ribbon Overlaps Logout/Success Message on Small Screens**

---

## Priority

Medium

## Severity

Low

---

## Environment

- Browser: Chrome (latest)
- OS: Windows / macOS / Linux
- Screen size: Approx. 360px width (simulating mobile view)

---

## Steps to Reproduce

1. Navigate to `http://the-internet.herokuapp.com/login`
2. Log in using valid credentials (`tomsmith` / `SuperSecretPassword!`)
3. Confirm the success message `"You logged into a secure area!"` appears
4. Click the logout button to return to the login page
5. Resize the browser window to around 360px wide
6. Observe the message banner and GitHub ribbon

---

## Expected Result

The message banner (logout or success) should remain fully visible and unobstructed across all screen sizes.

---

## Actual Result

The GitHub “Fork me” ribbon overlaps or partially blocks the message banner at small screen widths, occasionally obstructing the close (“X”) icon.

---

## Impact

This affects usability on mobile/small screens. Users may miss important feedback or be unable to dismiss the notification banner.

---

## Notes

- The issue may occur even when no message was displayed initially—window resizing alone sometimes causes the overlap.
- Suggest hiding or repositioning the GitHub ribbon on smaller screens to avoid interference with page content.

---

## Screenshot

![Overlapping Github Ribbon](./screenshot/Capture.PNG)
