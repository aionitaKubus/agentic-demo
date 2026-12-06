# Demo 3: Context and subagents

## Get the new files (only when the presenter says so)
    git stash -u
    git pull
Restart your agent so it reads the new files:
- Claude Code: /exit, then run `claude` again in the repo root
- VS Code: Ctrl+Shift+P, "Developer: Reload Window"

## What arrived
- AGENTS.md: project rules. CLAUDE.md and .github/copilot-instructions.md point to the same rules.
- test-runner agent (.claude/agents and .github/agents): can run tests and read files, cannot edit.
- src/ and test/: a reference solution for Demo 2. All tests pass.

## 1. A lazy, vibe-style prompt
Add shipping costs: 4.95 euro excl. VAT (standard rate) when the subtotal after discount is below 50 euro, otherwise free.

Watch: does it make a plan and wait, without being asked?

## 2. Approve
Approved.

## 3. Test with the subagent
- Claude Code: Use the test-runner subagent to verify.
- Copilot: pick "test-runner" in the agent dropdown, then: Run the tests.

## 4. Rabbit hole (optional)
- Claude Code: Use a subagent to find every place VAT is calculated and give me a 5-line summary.
- Copilot: only if your VS Code version supports subagents (#runSubagent).

## Validate
- Did it follow the rounding rule from AGENTS.md?
- Did it add new tests instead of changing existing ones?
- What could the test-runner NOT do?
