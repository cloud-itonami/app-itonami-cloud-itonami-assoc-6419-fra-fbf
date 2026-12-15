import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateAssociationCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationCode: {
      displayName: 'AssociationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageDate: {
      displayName: 'CoverageDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    coverageId: {
      displayName: 'CoverageId';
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
    isCovered: {
      displayName: 'IsCovered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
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
   * Run the association-covered? predicate against an association code and ISO3166 country to determine spec-basis admission.
   */
  export interface Params {
    readonly associationCode: ActionParam.PrimitiveType<'string'>;

    readonly coverageDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly coverageId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCovered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the association-covered? predicate against an association code and ISO3166 country to determine spec-basis admission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateAssociationCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateAssociationCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the association-covered? predicate against an association code and ISO3166 country to determine spec-basis admission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [coverageDate]
 * @param {ActionParam.PrimitiveType<"string">} coverageId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCovered]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateAssociationCoverage extends ActionDefinition<evaluateAssociationCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateAssociationCoverage';
    description: 'Run the association-covered? predicate against an association code and ISO3166 country to determine spec-basis admission.';
    displayName: 'Evaluate Association Coverage';
    modifiedEntities: {
      AssociationCoverage: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateAssociationCoverage.ParamsDefinition;
    rid: 'ri.action.evaluate-association-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-association-coverage';

    signatures: evaluateAssociationCoverage.Signatures;
  };
  apiName: 'evaluateAssociationCoverage';
  type: 'action';
  unsanitizedApiName: 'evaluate-association-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateAssociationCoverage: evaluateAssociationCoverage = {
  apiName: 'evaluateAssociationCoverage',
  type: 'action',
  unsanitizedApiName: 'evaluate-association-coverage',
  osdkMetadata: $osdkMetadata,
};
