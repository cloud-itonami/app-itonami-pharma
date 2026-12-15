import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KampoSeihin } from './KampoSeihin.js';
import type { RinshouKyouju } from './RinshouKyouju.js';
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

export namespace KoukiKiroku {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kesshouBun'
    | 'kourokuShurui'
    | 'shinsaBun'
    | 'shinsaKesshou'
    | 'shoukanBango'
    | 'shoukanSha'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly kenkyuuRecord: $SingleLinkAccessor<RinshouKyouju>;
    readonly seihinRecord: $SingleLinkAccessor<KampoSeihin>;
  }

  export interface Props {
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
     *   display name: 'KesshouBun'
     */
    readonly kesshouBun: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KourokuShurui'
     */
    readonly kourokuShurui: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinsaBun'
     */
    readonly shinsaBun: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinsaKesshou'
     */
    readonly shinsaKesshou: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoukanBango'
     */
    readonly shoukanBango: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoukanSha'
     */
    readonly shoukanSha: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KoukiKiroku, KoukiKiroku.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KoukiKiroku.Props = keyof KoukiKiroku.Props,
  > = $Osdk.Instance<KoukiKiroku, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KoukiKiroku.Props = keyof KoukiKiroku.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KoukiKiroku extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KoukiKiroku';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KoukiKiroku.ObjectSet;
    props: KoukiKiroku.Props;
    linksType: KoukiKiroku.Links;
    strictProps: KoukiKiroku.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KoukiKiroku';
    description: 'A regulatory filing, inspection, or compliance record for pharmaceutical products.';
    displayName: 'Regulatory Record';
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
      kenkyuuRecord: $ObjectMetadata.Link<RinshouKyouju, false>;
      seihinRecord: $ObjectMetadata.Link<KampoSeihin, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'KesshouBun'
       */
      kesshouBun: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KourokuShurui'
       */
      kourokuShurui: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinsaBun'
       */
      shinsaBun: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinsaKesshou'
       */
      shinsaKesshou: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukanBango'
       */
      shoukanBango: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukanSha'
       */
      shoukanSha: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KoukiKiroku';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KoukiKiroku = {
  type: 'object',
  apiName: 'KoukiKiroku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KoukiKiroku',
  },
} satisfies KoukiKiroku & { internalDoNotUseMetadata: { rid: string } } as KoukiKiroku;
