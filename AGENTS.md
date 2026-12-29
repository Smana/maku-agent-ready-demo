# Agent notes

Two small modules, one per stack. Tools are pinned in `mise.toml` (Node, Java 21).

- Node (repository root): `npm ci`, then `npm test` (Node's built-in `node --test`). Code in `src/`,
  tests in `test/`, one `*.test.js` per module.
- Java (`jvm/`): use the Maven wrapper, never a system `mvn`: `cd jvm && ./mvnw -B test`. Code in
  `jvm/src/main/java/demo/`, JUnit 5 tests beside it under `jvm/src/test/java/demo/`.
- A change comes with a test in the module it touches. Add no dependency unless the task asks for one.

## Rules taught in Maku

- Keep version validation errors formatted as 'invalid version: &lt;v>'.
