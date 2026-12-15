export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-fra-fbf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fbfindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419FraFb" as const;
export const ONTOLOGY_DISPLAY_NAME = "FBF Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "A read-only reference ontology cataloguing the Fédération Bancaire Française (FBF) self-regulatory rules, association coverage, and compliance facts for ISIC 6419 banking activities in France." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fbf-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "AssociationCoverage": "coverageId",
  "ComplianceFact": "factId",
  "AssociationFactsAbi": "abiId",
  "GovernanceActor": "actorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "evaluate-association-coverage": {
    "objectType": "AssociationCoverage",
    "primaryKey": "coverageId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-governance-actor": {
    "objectType": "GovernanceActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
