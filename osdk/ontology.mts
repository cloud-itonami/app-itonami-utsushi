import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-utsushi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMediaFrame = defineObject({
  apiName: "MediaFrame",
  displayName: "Media Frame",
  pluralDisplayName: "Media Frames",
  description: "A single decoded or encoded video/audio frame stored as a content-addressed Vault blob with CID metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentCid: str(),
    codecName: str(),
    frameIndex: int(),
    timestampMs: dbl(),
    isKeyframe: bool(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCodecKernel = defineObject({
  apiName: "CodecKernel",
  displayName: "Codec Kernel",
  pluralDisplayName: "Codec Kernels",
  description: "A capability-gated native codec kernel (R0 opaque or R1 gated) responsible for decode or encode operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kernelName: str(),
    capabilityTier: str(),
    hostWordId: str(),
    gasCostPerFrame: dbl(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilterGraph = defineObject({
  apiName: "FilterGraph",
  displayName: "Filter Graph",
  pluralDisplayName: "Filter Graphs",
  description: "A kotoba defgraph projection describing a media processing pipeline as a Pregel BSP computation graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphName: str(),
    nodeCount: int(),
    edgeCount: int(),
    pregelSuperstepLimit: int(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContainerSegment = defineObject({
  apiName: "ContainerSegment",
  displayName: "Container Segment",
  pluralDisplayName: "Container Segments",
  description: "A demuxed or muxed segment from an ISO BMFF container (MP4/MOV) representing a track or box range.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    containerFormat: str(),
    trackId: int(),
    byteOffset: int(),
    byteLength: int(),
    isRemuxed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionPolicy = defineObject({
  apiName: "ExecutionPolicy",
  displayName: "Execution Policy",
  pluralDisplayName: "Execution Policys",
  description: "A policy object governing capability gating, gas budgets, and effect permissions for pipeline execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxGasBudget: dbl(),
    allowedCapabilities: str(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkRun = defineObject({
  apiName: "BenchmarkRun",
  displayName: "Benchmark Run",
  pluralDisplayName: "Benchmark Runs",
  description: "A recorded benchmark execution (e.g. decode-cost-attribution, ffmpeg-comparison) with measured metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkName: str(),
    fixtureFile: str(),
    durationMs: dbl(),
    throughputFps: dbl(),
    passed: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFrameBelongsToGraph = defineLink({
  apiName: "frameBelongsToGraph",
  one: {
    object: objMediaFrame,
    metadata: {
      apiName: "frames",
      displayName: "frames",
      pluralDisplayName: "frames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilterGraph,
    metadata: {
      apiName: "filterGraph",
      displayName: "filterGraph",
      pluralDisplayName: "filterGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKernelProcessesFrame = defineLink({
  apiName: "kernelProcessesFrame",
  one: {
    object: objCodecKernel,
    metadata: {
      apiName: "processedFrames",
      displayName: "processedFrames",
      pluralDisplayName: "processedFrames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaFrame,
    metadata: {
      apiName: "codecKernel",
      displayName: "codecKernel",
      pluralDisplayName: "codecKernel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentFeedsGraph = defineLink({
  apiName: "segmentFeedsGraph",
  one: {
    object: objContainerSegment,
    metadata: {
      apiName: "inputSegments",
      displayName: "inputSegments",
      pluralDisplayName: "inputSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilterGraph,
    metadata: {
      apiName: "filterGraphRef3",
      displayName: "filterGraphRef3",
      pluralDisplayName: "filterGraphRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGraphGovernedByPolicy = defineLink({
  apiName: "graphGovernedByPolicy",
  one: {
    object: objFilterGraph,
    metadata: {
      apiName: "governedGraphs",
      displayName: "governedGraphs",
      pluralDisplayName: "governedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExecutionPolicy,
    metadata: {
      apiName: "executionPolicy",
      displayName: "executionPolicy",
      pluralDisplayName: "executionPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunBenchmarksGraph = defineLink({
  apiName: "runBenchmarksGraph",
  one: {
    object: objBenchmarkRun,
    metadata: {
      apiName: "benchmarkRuns",
      displayName: "benchmarkRuns",
      pluralDisplayName: "benchmarkRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilterGraph,
    metadata: {
      apiName: "filterGraphRef5",
      displayName: "filterGraphRef5",
      pluralDisplayName: "filterGraphRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDecodeFrame = defineCreateObjectAction({
  objectType: objMediaFrame,
  apiName: "decode-frame",
  displayName: "Decode Frame",
  description: "Invoke the capability-gated codec kernel to decode a raw bitstream segment into a MediaFrame.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentCid: reqStr(),
    codecName: reqStr(),
    frameIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRemuxSegment = defineCreateObjectAction({
  objectType: objContainerSegment,
  apiName: "remux-segment",
  displayName: "Remux Segment",
  description: "Repackage container segments into a new ISO BMFF container without re-encoding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    containerFormat: reqStr(),
    trackId: reqInt(),
    byteOffset: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforcePolicy = defineCreateObjectAction({
  objectType: objExecutionPolicy,
  apiName: "enforce-policy",
  displayName: "Enforce Policy",
  description: "Toggle enforcement of a policy and validate that all linked filter graphs comply.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxGasBudget: reqDbl(),
    allowedCapabilities: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunBenchmark = defineCreateObjectAction({
  objectType: objBenchmarkRun,
  apiName: "run-benchmark",
  displayName: "Run Benchmark",
  description: "Execute a benchmark suite against a filter graph and record throughput and cost metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkName: reqStr(),
    fixtureFile: reqStr(),
    durationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKernel = defineCreateObjectAction({
  objectType: objCodecKernel,
  apiName: "register-kernel",
  displayName: "Register Kernel",
  description: "Register a new codec kernel with its capability tier and host word binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kernelName: reqStr(),
    capabilityTier: reqStr(),
    hostWordId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
