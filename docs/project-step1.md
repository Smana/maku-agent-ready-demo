# Project step 1

This is the first step of the project: a repository that is ready for agents and has a passing
test on every stack.

## What step 1 covers

- Two small modules, one per stack: a Node module in `src/` and a Java module in `jvm/`.
- Tools pinned in `mise.toml`, so Node and Java versions are the same for everyone.
- One test suite per module, run by the continuous integration on every pull request.
- Short notes in `AGENTS.md` so an agent knows how to install, test and add a change.

## How to check step 1 is done

From the repository root:

- Node: `npm ci && npm test`
- Java: `cd jvm && ./mvnw -B test`

When both pass, step 1 is complete. Later steps build on this one; see the repository's `README.md`
for an overview.
