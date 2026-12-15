export const REPO_FULL_NAME = "cloud-itonami/app-itonami-utsushi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-utsushi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.utsushimediapipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUtsushi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Utsushi Media Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the utsushi time-based media library covering codec kernels, filtergraph orchestration, container demux/mux, and content-addressed frame storage." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/utsushi-media-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaFrame": "entityId",
  "CodecKernel": "entityId",
  "FilterGraph": "entityId",
  "ContainerSegment": "entityId",
  "ExecutionPolicy": "entityId",
  "BenchmarkRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "decode-frame": {
    "objectType": "MediaFrame",
    "primaryKey": "entityId"
  },
  "remux-segment": {
    "objectType": "ContainerSegment",
    "primaryKey": "entityId"
  },
  "enforce-policy": {
    "objectType": "ExecutionPolicy",
    "primaryKey": "entityId"
  },
  "run-benchmark": {
    "objectType": "BenchmarkRun",
    "primaryKey": "entityId"
  },
  "register-kernel": {
    "objectType": "CodecKernel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
