export const REPO_FULL_NAME = "cloud-itonami/app-itonami-pharma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-pharma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pharmaritsureki" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPharma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pharma Ritsureki Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for pharmaceutical product lifecycle tracking, regulatory compliance, and clinical supply chain management within the Itonami Pharma platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pharma-ritsureki-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KampoSeihin": "entityId",
  "RinshouKyouju": "entityId",
  "KuzuriChain": "entityId",
  "KoukiKiroku": "entityId",
  "ByouinShouhin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seihin-touroku": {
    "objectType": "KampoSeihin",
    "primaryKey": "entityId"
  },
  "rinshou-kaishi": {
    "objectType": "RinshouKyouju",
    "primaryKey": "entityId"
  },
  "kuzuri-koushin": {
    "objectType": "KuzuriChain",
    "primaryKey": "entityId"
  },
  "kouki-shinsei": {
    "objectType": "KoukiKiroku",
    "primaryKey": "entityId"
  },
  "shouhai-toroku": {
    "objectType": "ByouinShouhin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
