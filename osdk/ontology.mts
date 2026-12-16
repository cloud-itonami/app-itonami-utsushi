import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMediaPipeline = defineObject({
  apiName: "MediaPipeline",
  displayName: "Media Pipeline",
  pluralDisplayName: "Media Pipelines",
  description: "A kotoba defgraph projection representing a filtergraph orchestration (e.g. h264_mp4, mp4_h264, remux) executed via Pregel BSP.",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    pipelineKind: str(),
    pregelSupersteps: int(),
    lastModified: ts(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCodecKernel = defineObject({
  apiName: "CodecKernel",
  displayName: "Codec Kernel",
  pluralDisplayName: "Codec Kernels",
  description: "An R0 opaque or R1 capability-gated native codec kernel (libavcodec-backed) registered in the utsushi.codec store.",
  primaryKeyPropertyApiName: "kernelId",
  titlePropertyApiName: "kernelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    kernelId: str(),
    codecName: str(),
    capabilityTier: str(),
    hostWordBound: bool(),
    decodeCostMicroseconds: dbl(),
    pipelineId: str(),
    policyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaFixture = defineObject({
  apiName: "MediaFixture",
  displayName: "Media Fixture",
  pluralDisplayName: "Media Fixtures",
  description: "A test fixture file (H.264/MP4 container or reference YUV) used for codec encode/decode validation.",
  primaryKeyPropertyApiName: "fixtureId",
  titlePropertyApiName: "fixtureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fixtureId: str(),
    fixturePath: str(),
    containerFormat: str(),
    hasReferenceYuv: bool(),
    chromaSubsampling: str(),
    kernelId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRun = defineObject({
  apiName: "ValidationRun",
  displayName: "Validation Run",
  pluralDisplayName: "Validation Runs",
  description: "A single execution of the test suite or bench harness against a set of fixtures, producing pass/fail and cost-attribution results.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    suiteName: str(),
    totalTests: int(),
    passedTests: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapabilityPolicy = defineObject({
  apiName: "CapabilityPolicy",
  displayName: "Capability Policy",
  pluralDisplayName: "Capability Policys",
  description: "A kotoba policy artifact governing which capability-gated host imports are permitted for a given pipeline or kernel.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyScope: str(),
    allowedImports: str(),
    gasLimit: int(),
    enforced: bool(),
    pipelineId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba Artifact",
  pluralDisplayName: "Kotoba Artifacts",
  description: "A Kotoba S-form OaC specification or kotoba-clj source artifact tracked in the ontology for governance and migration.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    artifactKind: str(),
    migrationStatus: str(),
    lastSynced: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPipelineUsesKernel = defineLink({
  apiName: "pipelineUsesKernel",
  one: {
    object: objMediaPipeline,
    metadata: {
      apiName: "kernels",
      displayName: "kernels",
      pluralDisplayName: "kernels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodecKernel,
    metadata: {
      apiName: "pipelines",
      displayName: "pipelines",
      pluralDisplayName: "pipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const linkKernelValidatedByFixture = defineLink({
  apiName: "kernelValidatedByFixture",
  one: {
    object: objCodecKernel,
    metadata: {
      apiName: "fixtures",
      displayName: "fixtures",
      pluralDisplayName: "fixtures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaFixture,
    metadata: {
      apiName: "kernels",
      displayName: "kernels",
      pluralDisplayName: "kernels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "kernelId",
});

export const linkValidationRunCoversPipeline = defineLink({
  apiName: "validationRunCoversPipeline",
  one: {
    object: objValidationRun,
    metadata: {
      apiName: "pipelines",
      displayName: "pipelines",
      pluralDisplayName: "pipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaPipeline,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPipelineGovernedByPolicy = defineLink({
  apiName: "pipelineGovernedByPolicy",
  one: {
    object: objMediaPipeline,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapabilityPolicy,
    metadata: {
      apiName: "pipelines",
      displayName: "pipelines",
      pluralDisplayName: "pipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const linkPolicyAppliesToKernel = defineLink({
  apiName: "policyAppliesToKernel",
  one: {
    object: objCapabilityPolicy,
    metadata: {
      apiName: "kernels",
      displayName: "kernels",
      pluralDisplayName: "kernels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodecKernel,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "utsushiMediaPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "utsushiMediaPipelineGovernedRecords",
      displayName: "utsushiMediaPipelineGovernedRecords",
      pluralDisplayName: "utsushiMediaPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaPipeline,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "utsushiMediaPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "utsushiMediaPipelineDomainItems",
      displayName: "utsushiMediaPipelineDomainItems",
      pluralDisplayName: "utsushiMediaPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaPipeline,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCodecKernel = defineCreateObjectAction({
  objectType: objCodecKernel,
  apiName: "register-codec-kernel",
  displayName: "Register Codec Kernel",
  description: "Register a new R0/R1 capability-gated codec kernel into the utsushi.codec store with capability tier and host word binding.",
  status: "active",
  parameterConfiguration: {
    kernelId: reqStr(),
    codecName: reqStr(),
    capabilityTier: reqStr(),
    hostWordBound: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunValidationSuite = defineCreateObjectAction({
  objectType: objValidationRun,
  apiName: "run-validation-suite",
  displayName: "Run Validation Suite",
  description: "Trigger a test suite or bench harness execution against the specified pipeline and fixtures, recording pass/fail and cost attribution.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    suiteName: reqStr(),
    totalTests: reqInt(),
    passedTests: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCapabilityPolicy = defineCreateObjectAction({
  objectType: objCapabilityPolicy,
  apiName: "update-capability-policy",
  displayName: "Update Capability Policy",
  description: "Modify the allowed imports list or gas limit for a capability policy, enforcing ADR-2608130100 egress posture.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyScope: reqStr(),
    allowedImports: reqStr(),
    gasLimit: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteKotobaArtifact = defineCreateObjectAction({
  objectType: objKotobaArtifact,
  apiName: "promote-kotoba-artifact",
  displayName: "Promote Kotoba Artifact",
  description: "Advance the migration status of a Kotoba S-form OaC or kotoba-clj artifact from pending to in-progress or complete.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactPath: reqStr(),
    artifactKind: reqStr(),
    migrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachFixtureToKernel = defineCreateObjectAction({
  objectType: objMediaFixture,
  apiName: "attach-fixture-to-kernel",
  displayName: "Attach Fixture to Kernel",
  description: "Link a media fixture to a codec kernel for encode/decode validation, optionally specifying chroma subsampling expectations.",
  status: "active",
  parameterConfiguration: {
    fixtureId: reqStr(),
    fixturePath: reqStr(),
    containerFormat: reqStr(),
    hasReferenceYuv: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
