<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-utsushi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-utsushi-v1`
- **Display Name**: Utsushi Media Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `utsushiMediaPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `utsushiMediaPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MediaPipeline` (PK: `pipelineId`) — A kotoba defgraph projection representing a filtergraph orchestration (e.g. h264_mp4, mp4_h264, remux) executed via Pregel BSP.
- `CodecKernel` (PK: `kernelId`) — An R0 opaque or R1 capability-gated native codec kernel (libavcodec-backed) registered in the utsushi.codec store.
- `MediaFixture` (PK: `fixtureId`) — A test fixture file (H.264/MP4 container or reference YUV) used for codec encode/decode validation.
- `ValidationRun` (PK: `runId`) — A single execution of the test suite or bench harness against a set of fixtures, producing pass/fail and cost-attribution results.
- `CapabilityPolicy` (PK: `policyId`) — A kotoba policy artifact governing which capability-gated host imports are permitted for a given pipeline or kernel.
- `KotobaArtifact` (PK: `artifactId`) — A Kotoba S-form OaC specification or kotoba-clj source artifact tracked in the ontology for governance and migration.
