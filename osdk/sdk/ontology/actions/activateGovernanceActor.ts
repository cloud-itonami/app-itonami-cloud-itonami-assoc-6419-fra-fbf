import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGovernanceActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorActive: {
      displayName: 'ActorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorRole: {
      displayName: 'ActorRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorScope: {
      displayName: 'ActorScope';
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
   * Set a governance actor to active status within the compliance-fact federation.
   */
  export interface Params {
    readonly actorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly actorScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a governance actor to active status within the compliance-fact federation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGovernanceActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGovernanceActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a governance actor to active status within the compliance-fact federation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [actorActive]
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"string">} actorScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGovernanceActor extends ActionDefinition<activateGovernanceActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGovernanceActor';
    description: 'Set a governance actor to active status within the compliance-fact federation.';
    displayName: 'Activate Governance Actor';
    modifiedEntities: {
      GovernanceActor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGovernanceActor.ParamsDefinition;
    rid: 'ri.action.activate-governance-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-governance-actor';

    signatures: activateGovernanceActor.Signatures;
  };
  apiName: 'activateGovernanceActor';
  type: 'action';
  unsanitizedApiName: 'activate-governance-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGovernanceActor: activateGovernanceActor = {
  apiName: 'activateGovernanceActor',
  type: 'action',
  unsanitizedApiName: 'activate-governance-actor',
  osdkMetadata: $osdkMetadata,
};
