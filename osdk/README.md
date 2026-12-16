<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-aiueos — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-aiueos-v1`
- **Display Name**: Aiueos Dapp Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `aiueosDappOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `aiueosDappOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SessionApp` (PK: `entityId`) — A deployable session application within the aiueos dapp, backed by ClojureScript sources and HTML entry points.
- `Distribution` (PK: `entityId`) — A packaged distribution artifact (e.g., aiueos or awai) that bundles session apps and resources for deployment.
- `SourceArtifact` (PK: `entityId`) — A source file or module within the repository that contributes to the build of session apps or distributions.
- `ComputerExample` (PK: `entityId`) — An example demonstrating computer-use capabilities with backing container, policy, and WASM modules.
- `MaintainerProfile` (PK: `entityId`) — A Hermes maintainer profile defining SOUL, config, cron jobs, and scripts for automated operations.
- `OntologyMetadata` (PK: `entityId`) — Metadata record describing the OSDK ontology definition, SDK manifest, and Kotoba S-form specification.
