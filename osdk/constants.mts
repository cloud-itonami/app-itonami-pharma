export const REPO_FULL_NAME = "cloud-itonami/app-itonami-pharma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-pharma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pharmakampokanri" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPharma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pharma Kanri Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for traditional Japanese medicine (Kampo) product lifecycle management covering registration, dispensing, recall, and supply-chain traceability." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "pharmaKampoKanriToRepositoryAnchor",
    "fromObject": "KampoSeihin",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "pharmaKampoKanriToCanonicalParent",
    "fromObject": "KampoSeihin",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/pharma-kampo-kanri-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KampoSeihin": "entityId",
  "ByouinShouhin": "entityId",
  "KoukiKiroku": "entityId",
  "KuzuriChain": "entityId",
  "RinshouKyouju": "entityId",
  "ShouhaiToroku": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seihin-touroku": {
    "objectType": "KampoSeihin",
    "primaryKey": "entityId"
  },
  "kouki-shinsei": {
    "objectType": "KoukiKiroku",
    "primaryKey": "entityId"
  },
  "rinshou-kaishi": {
    "objectType": "RinshouKyouju",
    "primaryKey": "entityId"
  },
  "shouhai-toroku": {
    "objectType": "ShouhaiToroku",
    "primaryKey": "entityId"
  },
  "kuzuri-koushin": {
    "objectType": "KuzuriChain",
    "primaryKey": "entityId"
  },
  "byouin-shouhin-houjuu": {
    "objectType": "ByouinShouhin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
