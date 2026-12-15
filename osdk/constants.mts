export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aiueos" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aiueos-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aiueosdappshell" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAiueos" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aiueos Dapp Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the deployable shell of aiueos as an Itonami dapp, covering session apps, distributions, computer examples, and maintainer profiles." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aiueos-dapp-shell-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SessionApp": "entityId",
  "Distribution": "entityId",
  "ComputerExample": "entityId",
  "MaintainerProfile": "entityId",
  "SourceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-session-app": {
    "objectType": "SessionApp",
    "primaryKey": "entityId"
  },
  "publish-distribution": {
    "objectType": "Distribution",
    "primaryKey": "entityId"
  },
  "validate-computer-example": {
    "objectType": "ComputerExample",
    "primaryKey": "entityId"
  },
  "sync-maintainer-profile": {
    "objectType": "MaintainerProfile",
    "primaryKey": "entityId"
  },
  "index-source-artifact": {
    "objectType": "SourceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
