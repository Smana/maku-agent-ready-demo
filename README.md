# maku-agent-ready-demo

A minimal two-stack repository ready for [Maku](https://maku.build) agents: a Node module (`src/`,
tested with `node --test`) and a Java module (`jvm/`, Maven wrapper and JUnit 5).

It exercises the `npm`, `node` and `maven` check-egress profiles: an agent's sandbox runs
`.github/agent-checks.yaml` (`npm ci`, `npm test`, `./mvnw dependency:go-offline`, `./mvnw test`)
before it pushes. See [Make a repository ready](https://maku.build/docs/use/make-a-repository-ready/).

## Local verification

Run `npm test` for the Node module and `cd jvm && ./mvnw -B test` for the Java module.

Both checks also run in CI on every pull request.