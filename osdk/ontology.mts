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

export const objSessionApp = defineObject({
  apiName: "SessionApp",
  displayName: "Session App",
  pluralDisplayName: "Session Apps",
  description: "A deployable session application within the aiueos dapp, backed by ClojureScript sources and HTML entry points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    entryPoint: str(),
    presenterModule: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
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

export const objDistribution = defineObject({
  apiName: "Distribution",
  displayName: "Distribution",
  pluralDisplayName: "Distributions",
  description: "A packaged distribution artifact (e.g., aiueos or awai) that bundles session apps and resources for deployment.",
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

export const objSourceArtifact = defineObject({
  apiName: "SourceArtifact",
  displayName: "Source Artifact",
  pluralDisplayName: "Source Artifacts",
  description: "A source file or module within the repository that contributes to the build of session apps or distributions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    sizeBytes: int(),
    checksum: str(),
    lastModifiedAt: ts(),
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

export const objComputerExample = defineObject({
  apiName: "ComputerExample",
  displayName: "Computer Example",
  pluralDisplayName: "Computer Examples",
  description: "An example demonstrating computer-use capabilities with backing container, policy, and WASM modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exampleName: str(),
    hasBackingContainer: bool(),
    policyFile: str(),
    wasmModule: str(),
    isSandboxed: bool(),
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

export const objMaintainerProfile = defineObject({
  apiName: "MaintainerProfile",
  displayName: "Maintainer Profile",
  pluralDisplayName: "Maintainer Profiles",
  description: "A Hermes maintainer profile defining SOUL, config, cron jobs, and scripts for automated operations.",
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

export const objOntologyMetadata = defineObject({
  apiName: "OntologyMetadata",
  displayName: "Ontology Metadata",
  pluralDisplayName: "Ontology Metadatas",
  description: "Metadata record describing the OSDK ontology definition, SDK manifest, and Kotoba S-form specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ontologyVersion: str(),
    sdkManifestPath: str(),
    kotobaSpecPath: str(),
    isValidated: bool(),
    validatedAt: ts(),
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

export const linkSessionAppBelongsToDistribution = defineLink({
  apiName: "sessionAppBelongsToDistribution",
  one: {
    object: objSessionApp,
    metadata: {
      apiName: "sessionApps",
      displayName: "sessionApps",
      pluralDisplayName: "sessionApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistribution,
    metadata: {
      apiName: "distribution",
      displayName: "distribution",
      pluralDisplayName: "distribution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceArtifactFeedsSessionApp = defineLink({
  apiName: "sourceArtifactFeedsSessionApp",
  one: {
    object: objSourceArtifact,
    metadata: {
      apiName: "sourceArtifacts",
      displayName: "sourceArtifacts",
      pluralDisplayName: "sourceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
    metadata: {
      apiName: "sessionApp",
      displayName: "sessionApp",
      pluralDisplayName: "sessionApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComputerExampleUsesDistribution = defineLink({
  apiName: "computerExampleUsesDistribution",
  one: {
    object: objComputerExample,
    metadata: {
      apiName: "computerExamples",
      displayName: "computerExamples",
      pluralDisplayName: "computerExamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistribution,
    metadata: {
      apiName: "distributionRef3",
      displayName: "distributionRef3",
      pluralDisplayName: "distributionRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintainerProfileManagesSessionApp = defineLink({
  apiName: "maintainerProfileManagesSessionApp",
  one: {
    object: objMaintainerProfile,
    metadata: {
      apiName: "managedSessionApps",
      displayName: "managedSessionApps",
      pluralDisplayName: "managedSessionApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
    metadata: {
      apiName: "maintainerProfile",
      displayName: "maintainerProfile",
      pluralDisplayName: "maintainerProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOntologyMetadataDescribesSourceArtifact = defineLink({
  apiName: "ontologyMetadataDescribesSourceArtifact",
  one: {
    object: objOntologyMetadata,
    metadata: {
      apiName: "describedSourceArtifacts",
      displayName: "describedSourceArtifacts",
      pluralDisplayName: "describedSourceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "ontologyMetadata",
      displayName: "ontologyMetadata",
      pluralDisplayName: "ontologyMetadata",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "aiueosDappOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "aiueosDappOntologyGovernedRecords",
      displayName: "aiueosDappOntologyGovernedRecords",
      pluralDisplayName: "aiueosDappOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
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
  apiName: "aiueosDappOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "aiueosDappOntologyDomainItems",
      displayName: "aiueosDappOntologyDomainItems",
      pluralDisplayName: "aiueosDappOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionApp,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSessionApp = defineCreateObjectAction({
  objectType: objSessionApp,
  apiName: "register-session-app",
  displayName: "Register Session App",
  description: "Registers a new session app with its entry point, presenter module, and initial deployment state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    entryPoint: reqStr(),
    presenterModule: reqStr(),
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
  description: "Marks a distribution as published, records the publication timestamp, and validates the manifest.",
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

export const actionSyncMaintainerProfile = defineCreateObjectAction({
  objectType: objMaintainerProfile,
  apiName: "sync-maintainer-profile",
  displayName: "Sync Maintainer Profile",
  description: "Synchronizes a Hermes maintainer profile by refreshing SOUL, config, and cron job definitions from the repository.",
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

export const actionValidateComputerExample = defineCreateObjectAction({
  objectType: objComputerExample,
  apiName: "validate-computer-example",
  displayName: "Validate Computer Example",
  description: "Runs validation checks on a computer example including policy compliance, WASM module integrity, and sandbox configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exampleName: reqStr(),
    hasBackingContainer: reqBool(),
    policyFile: reqStr(),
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
  description: "Computes and stores the SHA-256 checksum for a source artifact and links it to the relevant session app.",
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

export const actionValidateOntologyMetadata = defineCreateObjectAction({
  objectType: objOntologyMetadata,
  apiName: "validate-ontology-metadata",
  displayName: "Validate Ontology Metadata",
  description: "Executes full ontology validation including Kotoba S-form conformance, SDK manifest checks, and cross-reference integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ontologyVersion: reqStr(),
    sdkManifestPath: reqStr(),
    kotobaSpecPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
