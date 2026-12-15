import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KuzuriChain } from './KuzuriChain.js';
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

export namespace ByouinShouhin {
  export type PropertyKeys =
    | 'byouinMeisho'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'shouhaiBango'
    | 'shouhaiBun'
    | 'shouhaiKaisuu'
    | 'shouhiKakaku'
    | 'shouhiShaMeisho'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly chainNode: $SingleLinkAccessor<KuzuriChain>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ByouinMeisho'
     */
    readonly byouinMeisho: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'ShouhaiBango'
     */
    readonly shouhaiBango: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShouhaiBun'
     */
    readonly shouhaiBun: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShouhaiKaisuu'
     */
    readonly shouhaiKaisuu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShouhiKakaku'
     */
    readonly shouhiKakaku: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShouhiShaMeisho'
     */
    readonly shouhiShaMeisho: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ByouinShouhin, ByouinShouhin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ByouinShouhin.Props = keyof ByouinShouhin.Props,
  > = $Osdk.Instance<ByouinShouhin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ByouinShouhin.Props = keyof ByouinShouhin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ByouinShouhin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ByouinShouhin';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ByouinShouhin.ObjectSet;
    props: ByouinShouhin.Props;
    linksType: ByouinShouhin.Links;
    strictProps: ByouinShouhin.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ByouinShouhin';
    description: 'A pharmacy dispensing or prescription fulfillment record.';
    displayName: 'Pharmacy Dispensation';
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
      chainNode: $ObjectMetadata.Link<KuzuriChain, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ByouinMeisho'
       */
      byouinMeisho: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ShouhaiBango'
       */
      shouhaiBango: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShouhaiBun'
       */
      shouhaiBun: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShouhaiKaisuu'
       */
      shouhaiKaisuu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShouhiKakaku'
       */
      shouhiKakaku: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShouhiShaMeisho'
       */
      shouhiShaMeisho: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ByouinShouhin';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ByouinShouhin = {
  type: 'object',
  apiName: 'ByouinShouhin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ByouinShouhin',
  },
} satisfies ByouinShouhin & { internalDoNotUseMetadata: { rid: string } } as ByouinShouhin;
