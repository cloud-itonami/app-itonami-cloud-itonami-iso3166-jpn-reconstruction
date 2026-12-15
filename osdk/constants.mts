export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-reconstruction" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.reconstructionzonecompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnReco" as const;
export const ONTOLOGY_DISPLAY_NAME = "Reconstruction Agency Special-Zone Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating eligibility, procurement rules, and compliance governance specific to Japan's Reconstruction Agency special reconstruction zones (復興特区)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/reconstruction-zone-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReconstructionZone": "entityId",
  "ProcurementEligibilityRule": "entityId",
  "ComplianceGovernor": "entityId",
  "OperatorProfile": "entityId",
  "AuditLedgerEntry": "entityId",
  "RegulatoryDocument": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-zone-eligibility": {
    "objectType": "ProcurementEligibilityRule",
    "primaryKey": "entityId"
  },
  "record-audit-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-operator-compliance-status": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "register-regulatory-document": {
    "objectType": "RegulatoryDocument",
    "primaryKey": "entityId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
