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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-fra-fbf under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Self-Regulatory Rule",
  pluralDisplayName: "Self-Regulatory Rules",
  description: "A single self-regulatory rule or code of conduct published by the FBF for the banking sector.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    lastAmendmentDate: ts(),
    isActive: bool(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationCoverage = defineObject({
  apiName: "AssociationCoverage",
  displayName: "Association Coverage Record",
  pluralDisplayName: "Association Coverage Records",
  description: "A bounded record indicating whether a given association is admitted by the association-covered? predicate and has spec-basis.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    associationCode: str(),
    iso3166Code: str(),
    isicCode: str(),
    isCovered: bool(),
    coverageDate: ts(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A single compliance fact derived from the association-facts ABI, representing an atomic assertion about a regulated entity's adherence to a rule.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factSource: str(),
    factStatement: str(),
    factTimestamp: ts(),
    isVerified: bool(),
    abiId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationFactsAbi = defineObject({
  apiName: "AssociationFactsAbi",
  displayName: "Association Facts ABI",
  pluralDisplayName: "Association Facts ABIs",
  description: "The bounded application binary interface contract governing the association-facts catalog surface.",
  primaryKeyPropertyApiName: "abiId",
  titlePropertyApiName: "abiId",
  implementsInterfaces: interfaceMapping,
  properties: {
    abiId: str(),
    abiVersion: str(),
    abiSurface: str(),
    lastUpdated: ts(),
    isReadOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceActor = defineObject({
  apiName: "GovernanceActor",
  displayName: "Governance Actor",
  pluralDisplayName: "Governance Actors",
  description: "An entity designated as a governance actor within the compliance-fact federation, such as the association-compliance-governor.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    actorRole: str(),
    actorScope: str(),
    actorActive: bool(),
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
  description: "An immutable entry in the audit ledger recording a governance or catalog operation.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryTimestamp: ts(),
    entryAction: str(),
    entryActorId: str(),
    entryHash: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleCoversAssociation = defineLink({
  apiName: "ruleCoversAssociation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "coveredAssociations",
      displayName: "coveredAssociations",
      pluralDisplayName: "coveredAssociations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationCoverage,
    metadata: {
      apiName: "coveringRules",
      displayName: "coveringRules",
      pluralDisplayName: "coveringRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkFactDerivedFromRule = defineLink({
  apiName: "factDerivedFromRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "derivedFacts",
      displayName: "derivedFacts",
      pluralDisplayName: "derivedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkAbiGovernsFacts = defineLink({
  apiName: "abiGovernsFacts",
  one: {
    object: objAssociationFactsAbi,
    metadata: {
      apiName: "governedFacts",
      displayName: "governedFacts",
      pluralDisplayName: "governedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "governingAbi",
      displayName: "governingAbi",
      pluralDisplayName: "governingAbi",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "abiId",
});

export const linkActorRecordsEntry = defineLink({
  apiName: "actorRecordsEntry",
  one: {
    object: objGovernanceActor,
    metadata: {
      apiName: "recordedEntries",
      displayName: "recordedEntries",
      pluralDisplayName: "recordedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordingActor",
      displayName: "recordingActor",
      pluralDisplayName: "recordingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkEntryVerifiesFact = defineLink({
  apiName: "entryVerifiesFact",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verifiedFacts",
      displayName: "verifiedFacts",
      pluralDisplayName: "verifiedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "verifyingEntry",
      displayName: "verifyingEntry",
      pluralDisplayName: "verifyingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "register-regulatory-rule",
  displayName: "Register Regulatory Rule",
  description: "Register a new self-regulatory rule into the FBF catalog with its metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateAssociationCoverage = defineCreateObjectAction({
  objectType: objAssociationCoverage,
  apiName: "evaluate-association-coverage",
  displayName: "Evaluate Association Coverage",
  description: "Run the association-covered? predicate against an association code and ISO3166 country to determine spec-basis admission.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    associationCode: reqStr(),
    iso3166Code: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Append a new compliance fact to the catalog derived from the association-facts ABI surface.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factSource: reqStr(),
    factStatement: reqStr(),
    factTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the audit ledger recording a governance operation with cryptographic hash.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    entryTimestamp: reqTs(),
    entryAction: reqStr(),
    entryActorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernanceActor = defineCreateObjectAction({
  objectType: objGovernanceActor,
  apiName: "activate-governance-actor",
  displayName: "Activate Governance Actor",
  description: "Set a governance actor to active status within the compliance-fact federation.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    actorScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
