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
  description: "Common governed interface for cloud-itonami/app-itonami-aiueos under ADR-2608130100 and ADR-0093.",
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

export const objSessionApp = defineObject({
  apiName: "SessionApp",
  displayName: "Session Application",
  pluralDisplayName: "Session Applications",
  description: "A deployable session application within the aiueos dapp shell, containing ClojureScript sources and HTML entry points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    entryPoint: str(),
    sourceRoot: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistribution = defineObject({
  apiName: "Distribution",
  displayName: "Distribution Package",
  pluralDisplayName: "Distribution Packages",
  description: "A distributable package definition for aiueos or awai, specifying build and release metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionName: str(),
    manifestPath: str(),
    version: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputerExample = defineObject({
  apiName: "ComputerExample",
  displayName: "Computer Use Example",
  pluralDisplayName: "Computer Use Examples",
  description: "An example configuration and backing container for computer-use scenarios within the aiueos ecosystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exampleName: str(),
    ednConfigPath: str(),
    watSourcePath: str(),
    hasBackingContainer: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintainerProfile = defineObject({
  apiName: "MaintainerProfile",
  displayName: "Maintainer Profile",
  pluralDisplayName: "Maintainer Profiles",
  description: "A Hermes maintainer profile defining SOUL, config, cron jobs, and scripts for aiueos operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulPath: str(),
    configPath: str(),
    cronJobCount: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceArtifact = defineObject({
  apiName: "SourceArtifact",
  displayName: "Source Artifact",
  pluralDisplayName: "Source Artifacts",
  description: "A source file or artifact within the aiueos dapp repository, tracked by path and language.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    sizeBytes: int(),
    isGenerated: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionAppContainsSource = defineLink({
  apiName: "sessionAppContainsSource",
  one: {
    object: objSessionApp,
    metadata: {
      apiName: "sourceArtifacts",
      displayName: "sourceArtifacts",
      pluralDisplayName: "sourceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "containingSessionApp",
      displayName: "containingSessionApp",
      pluralDisplayName: "containingSessionApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionBundlesSession = defineLink({
  apiName: "distributionBundlesSession",
  one: {
    object: objDistribution,
    metadata: {
      apiName: "bundledSessionApps",
      displayName: "bundledSessionApps",
      pluralDisplayName: "bundledSessionApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
    metadata: {
      apiName: "bundlingDistribution",
      displayName: "bundlingDistribution",
      pluralDisplayName: "bundlingDistribution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComputerExampleUsesSource = defineLink({
  apiName: "computerExampleUsesSource",
  one: {
    object: objComputerExample,
    metadata: {
      apiName: "referencedSources",
      displayName: "referencedSources",
      pluralDisplayName: "referencedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "referencedByComputerExample",
      displayName: "referencedByComputerExample",
      pluralDisplayName: "referencedByComputerExample",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintainerProfileManagesDistribution = defineLink({
  apiName: "maintainerProfileManagesDistribution",
  one: {
    object: objMaintainerProfile,
    metadata: {
      apiName: "managedDistributions",
      displayName: "managedDistributions",
      pluralDisplayName: "managedDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistribution,
    metadata: {
      apiName: "managingProfile",
      displayName: "managingProfile",
      pluralDisplayName: "managingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceArtifactBelongsToApp = defineLink({
  apiName: "sourceArtifactBelongsToApp",
  one: {
    object: objSourceArtifact,
    metadata: {
      apiName: "belongingSessionApps",
      displayName: "belongingSessionApps",
      pluralDisplayName: "belongingSessionApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
    metadata: {
      apiName: "owningSourceArtifact",
      displayName: "owningSourceArtifact",
      pluralDisplayName: "owningSourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSessionApp = defineCreateObjectAction({
  objectType: objSessionApp,
  apiName: "register-session-app",
  displayName: "Register Session App",
  description: "Registers a new session application within the aiueos dapp shell, validating its entry point and source root.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    entryPoint: reqStr(),
    sourceRoot: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDistribution = defineCreateObjectAction({
  objectType: objDistribution,
  apiName: "publish-distribution",
  displayName: "Publish Distribution",
  description: "Marks a distribution package as published and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionName: reqStr(),
    manifestPath: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateComputerExample = defineCreateObjectAction({
  objectType: objComputerExample,
  apiName: "validate-computer-example",
  displayName: "Validate Computer Example",
  description: "Runs validation checks on a computer example's EDN config and WAT source for correctness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exampleName: reqStr(),
    ednConfigPath: reqStr(),
    watSourcePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncMaintainerProfile = defineCreateObjectAction({
  objectType: objMaintainerProfile,
  apiName: "sync-maintainer-profile",
  displayName: "Sync Maintainer Profile",
  description: "Synchronizes a Hermes maintainer profile's SOUL, config, and cron job definitions against the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulPath: reqStr(),
    configPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIndexSourceArtifact = defineCreateObjectAction({
  objectType: objSourceArtifact,
  apiName: "index-source-artifact",
  displayName: "Index Source Artifact",
  description: "Indexes a source artifact by computing its size, detecting generated status, and recording modification time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    language: reqStr(),
    sizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
