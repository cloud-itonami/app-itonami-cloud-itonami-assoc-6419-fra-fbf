import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceFact } from './ComplianceFact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AssociationFactsAbi {
  export type PropertyKeys =
    | 'abiId'
    | 'abiSurface'
    | 'abiVersion'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReadOnly'
    | 'lastUpdated'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedFacts: ComplianceFact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AbiId'
     */
    readonly abiId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AbiSurface'
     */
    readonly abiSurface: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AbiVersion'
     */
    readonly abiVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReadOnly'
     */
    readonly isReadOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AssociationFactsAbi, AssociationFactsAbi.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssociationFactsAbi.Props = keyof AssociationFactsAbi.Props,
  > = $Osdk.Instance<AssociationFactsAbi, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssociationFactsAbi.Props = keyof AssociationFactsAbi.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssociationFactsAbi extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssociationFactsAbi';
  primaryKeyApiName: 'abiId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssociationFactsAbi.ObjectSet;
    props: AssociationFactsAbi.Props;
    linksType: AssociationFactsAbi.Links;
    strictProps: AssociationFactsAbi.StrictProps;
    requiredProps: 'abiId';
    apiName: 'AssociationFactsAbi';
    description: 'The bounded application binary interface contract governing the association-facts catalog surface.';
    displayName: 'Association Facts ABI';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governedFacts: $ObjectMetadata.Link<ComplianceFact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'abiId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AbiId'
       */
      abiId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AbiSurface'
       */
      abiSurface: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AbiVersion'
       */
      abiVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReadOnly'
       */
      isReadOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AssociationFactsAbi';
    status: 'ACTIVE';
    titleProperty: 'abiId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssociationFactsAbi = {
  type: 'object',
  apiName: 'AssociationFactsAbi',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'abiId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssociationFactsAbi',
  },
} satisfies AssociationFactsAbi & { internalDoNotUseMetadata: { rid: string } } as AssociationFactsAbi;
