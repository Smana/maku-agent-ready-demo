# Testing overview

A short overview of `maku-agent-ready-demo`: what it is and how it is laid out. The
[README](../README.md) has the commands to run the tests.

## What the repository is

A minimal two-stack repository made ready for [Maku](https://maku.build) agents. It holds one
small module per stack, each with a test suite, so that the `npm`, `node` and `maven` check
profiles have something real to build and test:

- Node (repository root): `src/version.js` exports `newest(a, b)` and `oldest(a, b)`, two
  helpers that compare version strings. It is tested with Node's built-in `node --test`.
- Java (`jvm/`): `Slug.of(title)` turns a title into a URL slug. It is built with the Maven
  wrapper and tested with JUnit 5.

The tools are pinned in `mise.toml`: Node 24 and Java 21. Maven is never taken from the system;
it comes from the wrapper in `jvm/`, which is itself pinned.

## How it is laid out

| Path | What it holds |
| --- | --- |
| `src/` | Node module code, one file per module |
| `test/` | Node tests, one `*.test.js` per module |
| `jvm/` | Java module: `pom.xml` and the Maven wrapper `mvnw` |
| `jvm/src/main/java/demo/` | Java code |
| `jvm/src/test/java/demo/` | JUnit 5 tests, beside the code they cover |
| `mise.toml` | Pinned tools used by the checks |
| `.github/agent-checks.yaml` | Checks an agent's sandbox runs before it pushes |
| `AGENTS.md` | Notes for agents working in the repository |

## Running the tests

From the repository root:

- Node: `npm ci && npm test`
- Java: `cd jvm && ./mvnw -B test`

A change comes with a test in the module it touches.
