# Project Summary & Reflection

**Name:** Sanjay Gonsalves  
**Project Title:** Secure Login Form Quality Assurance  
**Date:** August 2025

---

## 🧠 Overview

This project focused on testing a publicly available login form at [http://the-internet.herokuapp.com/login](http://the-internet.herokuapp.com/login). The goal was to validate functionality, usability, and basic security through a structured QA approach combining manual testing, automation, and defect reporting.

---

## ✅ My Approach

- Analyzed the page to identify key functional and non-functional requirements
- Outlined a high-level test plan covering scope, assumptions, and deliverables
- Performed exploratory testing to uncover edge cases and UI behavior
- Designed 5 detailed manual test cases (positive and negative scenarios)
- Automated the successful login flow using Playwright and TypeScript
- Logged a significant UI defect with visual proof
- Reflected on usability, responsiveness, and test mindset throughout

---

## 🧩 Challenges Faced

- Resizing behavior revealed overlapping UI elements (GitHub banner and logout message)
- Validating success messages with dynamic text (including the close “×” button)
- Deciding which negative edge cases to exclude to stay within scope of “regular user behavior”
- Aligning assertions to exact browser-rendered output in automation

---

## ⏱️ Time Spent

| Task                              | Time (Approx.)       |
| --------------------------------- | -------------------- |
| Requirements Analysis & Test Plan | 40 mins              |
| Exploratory Testing               | 30 mins              |
| Manual Test Case Design           | 30 mins              |
| Automation with Playwright        | 1 hr 30 mins         |
| Defect Reporting                  | 30 mins              |
| Reflection & Summary              | 15 mins              |
| **Total**                         | **~4 hours 15 mins** |

---

## 💡 Recommendations

- Add front-end validation for empty or malformed input
- Improve responsiveness of the message banner on small screens
- Consider showing clear guidelines (e.g., case sensitivity) for input formatting
- Reposition or hide the GitHub ribbon for better mobile UX

---

## 🙌 Final Thoughts

This assignment gave me an opportunity to showcase core QA principles—structured testing, attention to detail, exploratory creativity, and basic automation. It reinforced the value of a thoughtful user perspective and the importance of clarity in test documentation and defect reporting.
