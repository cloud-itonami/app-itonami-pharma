import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KampoSeihin } from './KampoSeihin.js';
import type { ByouinShouhin } from './ByouinShouhin.js';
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

export namespace KuzuriChain {
  export type PropertyKeys =
    | 'chainMeisho'
    | 'chainShurui'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kikouStatus'
    | 'saishuuKoushin'
    | 'shozaiKoosu'
    | 'tokyoTo'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly seihinRecord: $SingleLinkAccessor<KampoSeihin>;
    readonly shouhinRecords: ByouinShouhin.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChainMeisho'
     */
    readonly chainMeisho: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainShurui'
     */
    readonly chainShurui: $PropType['string'] | undefined;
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
     *   display name: 'KikouStatus'
     */
    readonly kikouStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SaishuuKoushin'
     */
    readonly saishuuKoushin: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShozaiKoosu'
     */
    readonly shozaiKoosu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokyoTo'
     */
    readonly tokyoTo: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KuzuriChain, KuzuriChain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KuzuriChain.Props = keyof KuzuriChain.Props,
  > = $Osdk.Instance<KuzuriChain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KuzuriChain.Props = keyof KuzuriChain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KuzuriChain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KuzuriChain';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KuzuriChain.ObjectSet;
    props: KuzuriChain.Props;
    linksType: KuzuriChain.Links;
    strictProps: KuzuriChain.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KuzuriChain';
    description: 'A distribution or supply chain node tracking pharmaceutical logistics.';
    displayName: 'Supply Chain Node';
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
      seihinRecord: $ObjectMetadata.Link<KampoSeihin, false>;
      shouhinRecords: $ObjectMetadata.Link<ByouinShouhin, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChainMeisho'
       */
      chainMeisho: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainShurui'
       */
      chainShurui: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'KikouStatus'
       */
      kikouStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SaishuuKoushin'
       */
      saishuuKoushin: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShozaiKoosu'
       */
      shozaiKoosu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokyoTo'
       */
      tokyoTo: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KuzuriChain';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KuzuriChain = {
  type: 'object',
  apiName: 'KuzuriChain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KuzuriChain',
  },
} satisfies KuzuriChain & { internalDoNotUseMetadata: { rid: string } } as KuzuriChain;
