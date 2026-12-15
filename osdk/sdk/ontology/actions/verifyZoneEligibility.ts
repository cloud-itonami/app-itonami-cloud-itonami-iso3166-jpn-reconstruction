import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyZoneEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    eligibilityCategory: {
      displayName: 'EligibilityCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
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
    localPresenceRequired: {
      displayName: 'LocalPresenceRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    minimumCapital: {
      displayName: 'MinimumCapital';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleDescription: {
      displayName: 'RuleDescription';
      multiplicity: false;
      nullable: false;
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
   * Evaluates whether an operator meets the eligibility criteria defined by a procurement eligibility rule within a specific reconstruction zone.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityCategory: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly localPresenceRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly minimumCapital?: ActionParam.PrimitiveType<'double'> | null;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether an operator meets the eligibility criteria defined by a procurement eligibility rule within a specific reconstruction zone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyZoneEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyZoneEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether an operator meets the eligibility criteria defined by a procurement eligibility rule within a specific reconstruction zone.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityCategory
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [localPresenceRequired]
 * @param {ActionParam.PrimitiveType<"double">} [minimumCapital]
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"string">} ruleDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyZoneEligibility extends ActionDefinition<verifyZoneEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyZoneEligibility';
    description: 'Evaluates whether an operator meets the eligibility criteria defined by a procurement eligibility rule within a specific reconstruction zone.';
    displayName: 'Verify Zone Eligibility';
    modifiedEntities: {
      ProcurementEligibilityRule: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyZoneEligibility.ParamsDefinition;
    rid: 'ri.action.verify-zone-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-zone-eligibility';

    signatures: verifyZoneEligibility.Signatures;
  };
  apiName: 'verifyZoneEligibility';
  type: 'action';
  unsanitizedApiName: 'verify-zone-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyZoneEligibility: verifyZoneEligibility = {
  apiName: 'verifyZoneEligibility',
  type: 'action',
  unsanitizedApiName: 'verify-zone-eligibility',
  osdkMetadata: $osdkMetadata,
};
