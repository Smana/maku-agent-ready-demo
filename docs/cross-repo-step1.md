# Cross-repo verification, step 1

This file is the first step of the v0.68 cross-repo verification test. It checks that an agent
factory task filed as a GitHub issue on this repository can add a new documentation file here,
from branch to pull request, without touching any other file.
The repository's existing checks (`npm test` and `./mvnw -B test`) still apply to the change.
