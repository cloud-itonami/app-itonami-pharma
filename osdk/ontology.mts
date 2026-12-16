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

export const objKampoSeihin = defineObject({
  apiName: "KampoSeihin",
  displayName: "Kampo Product",
  pluralDisplayName: "Kampo Products",
  description: "A registered traditional Japanese medicine (Kampo) product with regulatory classification and formulation details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seihinMeishou: str(),
    kampoRui: str(),
    zaiKenSuugou: str(),
    tourokuBi: ts(),
    shouhiKakaku: dbl(),
    kikaku: str(),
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

export const objByouinShouhin = defineObject({
  apiName: "ByouinShouhin",
  displayName: "Hospital Supply Item",
  pluralDisplayName: "Hospital Supply Items",
  description: "A pharmaceutical supply item tracked within a hospital or clinic pharmacy inventory system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shouhinCode: str(),
    zaikoSuugou: int(),
    saishuuHoujuuBi: ts(),
    shousouKaisuu: int(),
    tankaiKikaku: str(),
    kikakuKakaku: dbl(),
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

export const objKoukiKiroku = defineObject({
  apiName: "KoukiKiroku",
  displayName: "Regulatory Approval Record",
  pluralDisplayName: "Regulatory Approval Records",
  description: "A regulatory approval or renewal record filed with PMDA for a Kampo product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shinseiBangou: str(),
    shinseiBunrui: str(),
    shinseiBi: ts(),
    shouhinBi: ts(),
    shouhinKikan: int(),
    shinsaKekka: str(),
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

export const objKuzuriChain = defineObject({
  apiName: "KuzuriChain",
  displayName: "Distribution Chain",
  pluralDisplayName: "Distribution Chains",
  description: "A supply-chain distribution chain tracking movement of Kampo products from manufacturer to dispensing point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainMeishou: str(),
    keizaiBi: ts(),
    shouhinSuugou: int(),
    shouhinKakaku: dbl(),
    unsouKikan: int(),
    kankatsuKikan: int(),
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

export const objRinshouKyouju = defineObject({
  apiName: "RinshouKyouju",
  displayName: "Clinical Study",
  pluralDisplayName: "Clinical Studys",
  description: "A clinical study or trial record associated with Kampo product efficacy and safety evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kenkyuuMeishou: str(),
    kenkyuuShurui: str(),
    kaishiBi: ts(),
    shuuryouBi: ts(),
    kanjaSuugou: int(),
    shouhinKakaku: dbl(),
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

export const objShouhaiToroku = defineObject({
  apiName: "ShouhaiToroku",
  displayName: "Recall Registration",
  pluralDisplayName: "Recall Registrations",
  description: "A regulatory recall registration record for a Kampo product requiring market withdrawal or corrective action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shouhaiBangou: str(),
    shouhaiRui: str(),
    shouhaiBi: ts(),
    shouhaiKikan: int(),
    shouhaiSuugou: int(),
    shouhaiKakaku: dbl(),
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

export const linkSeihinKouki = defineLink({
  apiName: "seihinKouki",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "koukiKiroku",
      displayName: "koukiKiroku",
      pluralDisplayName: "koukiKiroku",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoukiKiroku,
    metadata: {
      apiName: "seihin",
      displayName: "seihin",
      pluralDisplayName: "seihin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeihinKuzuri = defineLink({
  apiName: "seihinKuzuri",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "kuzuriChain",
      displayName: "kuzuriChain",
      pluralDisplayName: "kuzuriChain",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKuzuriChain,
    metadata: {
      apiName: "seihin",
      displayName: "seihin",
      pluralDisplayName: "seihin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeihinRinshou = defineLink({
  apiName: "seihinRinshou",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "rinshouKyouju",
      displayName: "rinshouKyouju",
      pluralDisplayName: "rinshouKyouju",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRinshouKyouju,
    metadata: {
      apiName: "seihin",
      displayName: "seihin",
      pluralDisplayName: "seihin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkByouinShouhinSeihin = defineLink({
  apiName: "byouinShouhinSeihin",
  one: {
    object: objByouinShouhin,
    metadata: {
      apiName: "seihin",
      displayName: "seihin",
      pluralDisplayName: "seihin",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKampoSeihin,
    metadata: {
      apiName: "byouinShouhin",
      displayName: "byouinShouhin",
      pluralDisplayName: "byouinShouhin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeihinShouhai = defineLink({
  apiName: "seihinShouhai",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "shouhaiToroku",
      displayName: "shouhaiToroku",
      pluralDisplayName: "shouhaiToroku",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShouhaiToroku,
    metadata: {
      apiName: "seihin",
      displayName: "seihin",
      pluralDisplayName: "seihin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "pharmaKampoKanriToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "pharmaKampoKanriGovernedRecords",
      displayName: "pharmaKampoKanriGovernedRecords",
      pluralDisplayName: "pharmaKampoKanriGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKampoSeihin,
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
  apiName: "pharmaKampoKanriToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "pharmaKampoKanriDomainItems",
      displayName: "pharmaKampoKanriDomainItems",
      pluralDisplayName: "pharmaKampoKanriDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKampoSeihin,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSeihinTouroku = defineCreateObjectAction({
  objectType: objKampoSeihin,
  apiName: "seihin-touroku",
  displayName: "Register Kampo Product",
  description: "Create a new Kampo product registration record with initial regulatory classification and formulation details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seihinMeishou: reqStr(),
    kampoRui: reqStr(),
    zaiKenSuugou: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionKoukiShinsei = defineCreateObjectAction({
  objectType: objKoukiKiroku,
  apiName: "kouki-shinsei",
  displayName: "File Approval Application",
  description: "Submit a regulatory approval or renewal application for a Kampo product to PMDA.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shinseiBangou: reqStr(),
    shinseiBunrui: reqStr(),
    shinseiBi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRinshouKaishi = defineCreateObjectAction({
  objectType: objRinshouKyouju,
  apiName: "rinshou-kaishi",
  displayName: "Initiate Clinical Study",
  description: "Open a new clinical study record for efficacy or safety evaluation of a Kampo product.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kenkyuuMeishou: reqStr(),
    kenkyuuShurui: reqStr(),
    kaishiBi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShouhaiToroku = defineCreateObjectAction({
  objectType: objShouhaiToroku,
  apiName: "shouhai-toroku",
  displayName: "Register Recall",
  description: "Create a regulatory recall registration for a Kampo product requiring market withdrawal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shouhaiBangou: reqStr(),
    shouhaiRui: reqStr(),
    shouhaiBi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionKuzuriKoushin = defineCreateObjectAction({
  objectType: objKuzuriChain,
  apiName: "kuzuri-koushin",
  displayName: "Update Distribution Chain",
  description: "Update the status or parameters of an existing distribution chain record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainMeishou: reqStr(),
    keizaiBi: reqTs(),
    shouhinSuugou: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionByouinShouhinHoujuu = defineCreateObjectAction({
  objectType: objByouinShouhin,
  apiName: "byouin-shouhin-houjuu",
  displayName: "Replenish Hospital Supply",
  description: "Record a replenishment event for a hospital pharmacy supply item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shouhinCode: reqStr(),
    zaikoSuugou: reqInt(),
    saishuuHoujuuBi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
