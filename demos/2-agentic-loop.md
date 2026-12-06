# Demo 2: The agentic loop

No git pull needed. Work in the repo root. Send one step at a time and READ the answers.

## 1. Understand
Explain this codebase. Don't change anything. What risks do you see in src/invoice.js?

## 2. Plan
Plan how to add discount codes (SINT10 = 10% off the subtotal before VAT) and fix the failing tests. List the files and tests you'll touch. Don't write code yet.

## 3. Execute
Approved. Implement the plan.

## 4. Test
Run npm test and summarise the result.

## 5. Validate (this one is you)
Run `git diff` and check:
- Did it change or delete an existing test?
- Where does it round to cents?
- What happens with "sint10", " SINT10 " or an unknown code?
- Could you explain this code to a colleague?
