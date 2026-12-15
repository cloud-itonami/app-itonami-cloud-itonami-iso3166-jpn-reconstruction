import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditorId: {
      displayName: 'AuditorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditResult: {
      displayName: 'AuditResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    auditType: {
      displayName: 'AuditType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an immutable audit ledger entry documenting a compliance governor's decision on operator eligibility or procurement adherence.
   */
  export interface Params {
    readonly auditorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditResult: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly auditType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable audit ledger entry documenting a compliance governor's decision on operator eligibility or procurement adherence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable audit ledger entry documenting a compliance governor's decision on operator eligibility or procurement adherence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditorId]
 * @param {ActionParam.PrimitiveType<"string">} auditResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} auditType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditDecision extends ActionDefinition<recordAuditDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditDecision';
    description: "Creates an immutable audit ledger entry documenting a compliance governor's decision on operator eligibility or procurement adherence.";
    displayName: 'Record Audit Decision';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditDecision.ParamsDefinition;
    rid: 'ri.action.record-audit-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-decision';

    signatures: recordAuditDecision.Signatures;
  };
  apiName: 'recordAuditDecision';
  type: 'action';
  unsanitizedApiName: 'record-audit-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditDecision: recordAuditDecision = {
  apiName: 'recordAuditDecision',
  type: 'action',
  unsanitizedApiName: 'record-audit-decision',
  osdkMetadata: $osdkMetadata,
};
