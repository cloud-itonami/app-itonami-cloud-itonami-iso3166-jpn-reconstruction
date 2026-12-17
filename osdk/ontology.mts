import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objReconstructionZone = defineObject({
  apiName: "ReconstructionZone",
  displayName: "Reconstruction Zone",
  pluralDisplayName: "Reconstruction Zones",
  description: "A designated special reconstruction zone (復興特区) under the Reconstruction Agency, defining geographic and regulatory boundaries for disaster-recovery procurement eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneNameJa: str(),
    zoneNameRomaji: str(),
    prefectureCode: str(),
    designatedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEligibilityRule = defineObject({
  apiName: "ProcurementEligibilityRule",
  displayName: "Procurement Eligibility Rule",
  pluralDisplayName: "Procurement Eligibility Rules",
  description: "A rule defining whether an operator is eligible to bid on or receive contracts within a specific reconstruction zone, based on regulatory criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    eligibilityCategory: str(),
    minimumCapital: dbl(),
    localPresenceRequired: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent compliance governor entity responsible for overseeing procurement eligibility and regulatory adherence within reconstruction zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    governorName: str(),
    governorType: str(),
    jurisdictionScope: str(),
    certificationLevel: str(),
    activeSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A profile of an incorporated operator seeking to participate in reconstruction-zone procurement, including their capabilities and compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    corporateRegistrationNumber: str(),
    serviceCategory: str(),
    complianceStatus: str(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a compliance audit or governance decision within the reconstruction-zone procurement framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    auditType: str(),
    auditResult: str(),
    auditTimestamp: ts(),
    auditorId: str(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryDocument = defineObject({
  apiName: "RegulatoryDocument",
  displayName: "Regulatory Document",
  pluralDisplayName: "Regulatory Documents",
  description: "An official document or regulation issued by the Reconstruction Agency governing procurement or eligibility within special reconstruction zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentId: str(),
    documentTitle: str(),
    documentType: str(),
    issuedDate: ts(),
    effectiveDate: ts(),
    isSuperseded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZoneContainsEligibilityRule = defineLink({
  apiName: "zoneContainsEligibilityRule",
  one: {
    object: objReconstructionZone,
    metadata: {
      apiName: "eligibilityRules",
      displayName: "eligibilityRules",
      pluralDisplayName: "eligibilityRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibilityRule,
    metadata: {
      apiName: "governingZone",
      displayName: "governingZone",
      pluralDisplayName: "governingZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesZone = defineLink({
  apiName: "governorOverseesZone",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenZones",
      displayName: "overseenZones",
      pluralDisplayName: "overseenZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconstructionZone,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSubjectToEligibilityRule = defineLink({
  apiName: "operatorSubjectToEligibilityRule",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibilityRule,
    metadata: {
      apiName: "subjectOperators",
      displayName: "subjectOperators",
      pluralDisplayName: "subjectOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsGovernorDecision = defineLink({
  apiName: "auditLedgerRecordsGovernorDecision",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryDocumentInformsEligibilityRule = defineLink({
  apiName: "regulatoryDocumentInformsEligibilityRule",
  one: {
    object: objRegulatoryDocument,
    metadata: {
      apiName: "informedRules",
      displayName: "informedRules",
      pluralDisplayName: "informedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibilityRule,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyZoneEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibilityRule,
  apiName: "verify-zone-eligibility",
  displayName: "Verify Zone Eligibility",
  description: "Evaluates whether an operator meets the eligibility criteria defined by a procurement eligibility rule within a specific reconstruction zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleDescription: reqStr(),
    eligibilityCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-decision",
  displayName: "Record Audit Decision",
  description: "Creates an immutable audit ledger entry documenting a compliance governor's decision on operator eligibility or procurement adherence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    auditType: reqStr(),
    auditResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOperatorComplianceStatus = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "update-operator-compliance-status",
  displayName: "Update Operator Compliance Status",
  description: "Updates the compliance status of an operator profile based on the latest audit results and eligibility rule evaluations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    operatorName: reqStr(),
    corporateRegistrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRegulatoryDocument = defineCreateObjectAction({
  objectType: objRegulatoryDocument,
  apiName: "register-regulatory-document",
  displayName: "Register Regulatory Document",
  description: "Registers a new or updated regulatory document issued by the Reconstruction Agency into the compliance knowledge base.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentId: reqStr(),
    documentTitle: reqStr(),
    documentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activates or reactivates a compliance governor entity and assigns jurisdiction over one or more reconstruction zones.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    governorName: reqStr(),
    governorType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
