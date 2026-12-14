## What changed

<!-- In plain words, what does this pull request do? Two to four sentences. -->

## Why

<!-- The problem it solves or the goal it moves forward. Link the issue: Closes #123 -->

## Look closely here

<!-- The parts that need a real human look, with file paths, and why: security,
     sessions, data migrations, the runner's allowed domains, tricky logic.
     Write "Nothing special" if it's routine. -->

## How to test

<!-- Steps a reviewer can follow locally, and what they should see. -->

## Checklist

- [ ] Tests cover the changed behavior
- [ ] No passwords, sessions, tokens, or personal data in code, logs, fixtures, or screenshots
- [ ] New provider: fixture recorded and scrubbed, `go run ./runner validate providers` passes
- [ ] Docs updated (README, CONTRIBUTING, or provider docs) if behavior changed
