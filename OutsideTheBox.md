Thinking Outside the Box – Vending Machine Test Strategy  
Author: Sanjay Gonsalves  
Date: August 2025

Scenario:  
Testing a vending machine that dispenses drinks, with no access to internal components, backend logs, or internal mechanisms. All testing must be based on external user-facing interactions and visual outcomes.

---

Test Areas & Approach:

1. **Coin/Bill/Card Acceptance**

   - Insert valid and invalid coins/bills (e.g., foreign currency, torn bills)
   - Attempt payment using different types of cards (if supported)
   - Observe if payment is accepted, rejected, or if any error is displayed

2. **Drink Selection**

   - Press every drink selection button
   - Confirm correct drink is dispensed
   - Try selecting an out-of-stock item to verify if machine prevents it

3. **Change Dispensing**

   - Insert more money than the drink cost
   - Confirm change is returned accurately
   - Test edge cases (e.g., exact change not available)

4. **Display & Feedback**

   - Check that the digital screen or LED displays proper messages:
     - "Insert Coin", "Make Selection", "Thank You", "Out of Stock"
   - Observe error handling (e.g., invalid selection or stuck item)

5. **Physical Accessibility & UI**
   - Ensure buttons are responsive and labeled clearly
   - Confirm screen readability under sunlight or low-light conditions
   - Test for accessibility (e.g., reachable by wheelchair user)

Bonus Ideas:

- Test machine behavior when power is interrupted (e.g., mid-payment or mid-dispense)
- Assess reliability over multiple cycles (e.g., 10 purchases in a row)

---

Conclusion:
Even without internal access, I can perform meaningful testing by thinking like a user. Testing the UI, input methods, feedback mechanisms, and common usage paths allows me to uncover real-world issues that would impact user satisfaction and trust.
