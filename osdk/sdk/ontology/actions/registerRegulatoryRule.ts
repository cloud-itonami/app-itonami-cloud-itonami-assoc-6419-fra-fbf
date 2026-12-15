import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRegulatoryRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAmendmentDate: {
      displayName: 'LastAmendmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleCategory: {
      displayName: 'RuleCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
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
   * Register a new self-regulatory rule into the FBF catalog with its metadata and effective date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAmendmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleCategory: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new self-regulatory rule into the FBF catalog with its metadata and effective date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRegulatoryRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRegulatoryRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new self-regulatory rule into the FBF catalog with its metadata and effective date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [factId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAmendmentDate]
 * @param {ActionParam.PrimitiveType<"string">} ruleCategory
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRegulatoryRule extends ActionDefinition<registerRegulatoryRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRegulatoryRule';
    description: 'Register a new self-regulatory rule into the FBF catalog with its metadata and effective date.';
    displayName: 'Register Regulatory Rule';
    modifiedEntities: {
      RegulatoryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRegulatoryRule.ParamsDefinition;
    rid: 'ri.action.register-regulatory-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-regulatory-rule';

    signatures: registerRegulatoryRule.Signatures;
  };
  apiName: 'registerRegulatoryRule';
  type: 'action';
  unsanitizedApiName: 'register-regulatory-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRegulatoryRule: registerRegulatoryRule = {
  apiName: 'registerRegulatoryRule',
  type: 'action',
  unsanitizedApiName: 'register-regulatory-rule',
  osdkMetadata: $osdkMetadata,
};
