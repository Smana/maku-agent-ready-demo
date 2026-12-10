# maku-agent-ready-demo

A minimal two-stack repository ready for [Maku](https://maku.build) agents: a Node module (`src/`,
tested with `node --test`) and a Java module (`jvm/`, Maven wrapper and JUnit 5).

It exercises the `npm`, `node` and `maven` check-egress profiles: an agent's sandbox runs
`.github/agent-checks.yaml` (`npm ci`, `npm test`, `./mvnw dependency:go-offline`, `./mvnw test`)
before it pushes. See [Make a repository ready](https://maku.build/docs/use/make-a-repository-ready/).

## Run it locally

The tools are pinned in `mise.toml` (Node 24, Java 21). For the Node module, from the repository
root:

```sh
npm ci
npm test
```

For the Java module, use the Maven wrapper from `jvm/` rather than a system `mvn`:

```sh
cd jvm && ./mvnw -B test
```
