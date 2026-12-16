export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aiueos" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aiueos-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aiueosdappontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAiueos" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aiueos Dapp Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the aiueos Itonami dapp covering session apps, distributions, source artifacts, computer examples, and maintainer profiles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "aiueosDappOntologyToRepositoryAnchor",
    "fromObject": "SessionApp",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "aiueosDappOntologyToCanonicalParent",
    "fromObject": "SessionApp",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/aiueos-dapp-ontology-osdk/1" as const;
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
  "SourceArtifact": "entityId",
  "ComputerExample": "entityId",
  "MaintainerProfile": "entityId",
  "OntologyMetadata": "entityId"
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
  "sync-maintainer-profile": {
    "objectType": "MaintainerProfile",
    "primaryKey": "entityId"
  },
  "validate-computer-example": {
    "objectType": "ComputerExample",
    "primaryKey": "entityId"
  },
  "index-source-artifact": {
    "objectType": "SourceArtifact",
    "primaryKey": "entityId"
  },
  "validate-ontology-metadata": {
    "objectType": "OntologyMetadata",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
