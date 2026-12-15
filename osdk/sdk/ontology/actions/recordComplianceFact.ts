import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abiId: {
      displayName: 'AbiId';
      multiplicity: false;
      nullable: true;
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    factSource: {
      displayName: 'FactSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factStatement: {
      displayName: 'FactStatement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factTimestamp: {
      displayName: 'FactTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Append a new compliance fact to the catalog derived from the association-facts ABI surface.
   */
  export interface Params {
    readonly abiId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly factSource: ActionParam.PrimitiveType<'string'>;

    readonly factStatement: ActionParam.PrimitiveType<'string'>;

    readonly factTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new compliance fact to the catalog derived from the association-facts ABI surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new compliance fact to the catalog derived from the association-facts ABI surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [abiId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} factSource
 * @param {ActionParam.PrimitiveType<"string">} factStatement
 * @param {ActionParam.PrimitiveType<"timestamp">} factTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceFact extends ActionDefinition<recordComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceFact';
    description: 'Append a new compliance fact to the catalog derived from the association-facts ABI surface.';
    displayName: 'Record Compliance Fact';
    modifiedEntities: {
      ComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceFact.ParamsDefinition;
    rid: 'ri.action.record-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-fact';

    signatures: recordComplianceFact.Signatures;
  };
  apiName: 'recordComplianceFact';
  type: 'action';
  unsanitizedApiName: 'record-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceFact: recordComplianceFact = {
  apiName: 'recordComplianceFact',
  type: 'action',
  unsanitizedApiName: 'record-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
