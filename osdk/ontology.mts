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
  description: "Common governed interface for cloud-itonami/app-itonami-pharma under ADR-2608130100 and ADR-0093.",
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

export const objKampoSeihin = defineObject({
  apiName: "KampoSeihin",
  displayName: "Kampo Product",
  pluralDisplayName: "Kampo Products",
  description: "A traditional Japanese herbal medicine (Kampo) or pharmaceutical product managed in the Itonami catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seihinMeisho: str(),
    romajiMeisho: str(),
    zaikeiBango: str(),
    seisakuKaisha: str(),
    katsuyaku: bool(),
    shoutouhi: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRinshouKyouju = defineObject({
  apiName: "RinshouKyouju",
  displayName: "Clinical Study",
  pluralDisplayName: "Clinical Studys",
  description: "A clinical trial or research study associated with pharmaceutical products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kenkyuuMeisho: str(),
    shikenBango: str(),
    shikenSoudan: int(),
    shikenKaidan: str(),
    shikenKaishi: ts(),
    shikenShuuryou: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKuzuriChain = defineObject({
  apiName: "KuzuriChain",
  displayName: "Supply Chain Node",
  pluralDisplayName: "Supply Chain Nodes",
  description: "A distribution or supply chain node tracking pharmaceutical logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainMeisho: str(),
    chainShurui: str(),
    tokyoTo: str(),
    shozaiKoosu: int(),
    saishuuKoushin: ts(),
    kikouStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoukiKiroku = defineObject({
  apiName: "KoukiKiroku",
  displayName: "Regulatory Record",
  pluralDisplayName: "Regulatory Records",
  description: "A regulatory filing, inspection, or compliance record for pharmaceutical products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kourokuShurui: str(),
    shoukanBango: str(),
    shinsaKesshou: str(),
    shinsaBun: ts(),
    kesshouBun: ts(),
    shoukanSha: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objByouinShouhin = defineObject({
  apiName: "ByouinShouhin",
  displayName: "Pharmacy Dispensation",
  pluralDisplayName: "Pharmacy Dispensations",
  description: "A pharmacy dispensing or prescription fulfillment record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shouhaiBango: str(),
    byouinMeisho: str(),
    shouhaiKaisuu: int(),
    shouhaiBun: ts(),
    shouhiShaMeisho: str(),
    shouhiKakaku: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeihinRinshouKanketsu = defineLink({
  apiName: "seihinRinshouKanketsu",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "kenkyuuRecords",
      displayName: "kenkyuuRecords",
      pluralDisplayName: "kenkyuuRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRinshouKyouju,
    metadata: {
      apiName: "seihinRecord",
      displayName: "seihinRecord",
      pluralDisplayName: "seihinRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeihinKuzuriTsuizoku = defineLink({
  apiName: "seihinKuzuriTsuizoku",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "chainNodes",
      displayName: "chainNodes",
      pluralDisplayName: "chainNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKuzuriChain,
    metadata: {
      apiName: "seihinRecord",
      displayName: "seihinRecord",
      pluralDisplayName: "seihinRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeihinKoukiKiroku = defineLink({
  apiName: "seihinKoukiKiroku",
  one: {
    object: objKampoSeihin,
    metadata: {
      apiName: "koukiRecords",
      displayName: "koukiRecords",
      pluralDisplayName: "koukiRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoukiKiroku,
    metadata: {
      apiName: "seihinRecord",
      displayName: "seihinRecord",
      pluralDisplayName: "seihinRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKuzuriShouhaiTsuzoku = defineLink({
  apiName: "kuzuriShouhaiTsuzoku",
  one: {
    object: objKuzuriChain,
    metadata: {
      apiName: "shouhinRecords",
      displayName: "shouhinRecords",
      pluralDisplayName: "shouhinRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objByouinShouhin,
    metadata: {
      apiName: "chainNode",
      displayName: "chainNode",
      pluralDisplayName: "chainNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRinshouKoukiKanketsu = defineLink({
  apiName: "rinshouKoukiKanketsu",
  one: {
    object: objRinshouKyouju,
    metadata: {
      apiName: "koukiRecords",
      displayName: "koukiRecords",
      pluralDisplayName: "koukiRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoukiKiroku,
    metadata: {
      apiName: "kenkyuuRecord",
      displayName: "kenkyuuRecord",
      pluralDisplayName: "kenkyuuRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeihinTouroku = defineCreateObjectAction({
  objectType: objKampoSeihin,
  apiName: "seihin-touroku",
  displayName: "Register Product",
  description: "Registers a new pharmaceutical or Kampo product into the catalog with initial regulatory metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seihinMeisho: reqStr(),
    romajiMeisho: reqStr(),
    zaikeiBango: reqStr(),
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
  description: "Creates a new clinical study record and sets its status to active with a start date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kenkyuuMeisho: reqStr(),
    shikenBango: reqStr(),
    shikenSoudan: reqInt(),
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
  displayName: "Update Supply Chain Inventory",
  description: "Updates the inventory count and last-update timestamp for a supply chain node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainMeisho: reqStr(),
    chainShurui: reqStr(),
    tokyoTo: reqStr(),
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
  displayName: "Submit Regulatory Filing",
  description: "Submits a new regulatory filing or renewal request and sets status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kourokuShurui: reqStr(),
    shoukanBango: reqStr(),
    shinsaKesshou: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShouhaiToroku = defineCreateObjectAction({
  objectType: objByouinShouhin,
  apiName: "shouhai-toroku",
  displayName: "Record Dispensation",
  description: "Logs a pharmacy dispensation event with prescription details and cost.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shouhaiBango: reqStr(),
    byouinMeisho: reqStr(),
    shouhaiKaisuu: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
