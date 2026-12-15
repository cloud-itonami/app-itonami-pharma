import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KampoSeihin } from './KampoSeihin.js';
import type { KoukiKiroku } from './KoukiKiroku.js';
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

export namespace RinshouKyouju {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kenkyuuMeisho'
    | 'shikenBango'
    | 'shikenKaidan'
    | 'shikenKaishi'
    | 'shikenShuuryou'
    | 'shikenSoudan'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly koukiRecords: KoukiKiroku.ObjectSet;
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
     *   display name: 'KenkyuuMeisho'
     */
    readonly kenkyuuMeisho: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikenBango'
     */
    readonly shikenBango: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikenKaidan'
     */
    readonly shikenKaidan: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikenKaishi'
     */
    readonly shikenKaishi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikenShuuryou'
     */
    readonly shikenShuuryou: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikenSoudan'
     */
    readonly shikenSoudan: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RinshouKyouju, RinshouKyouju.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RinshouKyouju.Props = keyof RinshouKyouju.Props,
  > = $Osdk.Instance<RinshouKyouju, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RinshouKyouju.Props = keyof RinshouKyouju.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RinshouKyouju extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RinshouKyouju';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RinshouKyouju.ObjectSet;
    props: RinshouKyouju.Props;
    linksType: RinshouKyouju.Links;
    strictProps: RinshouKyouju.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RinshouKyouju';
    description: 'A clinical trial or research study associated with pharmaceutical products.';
    displayName: 'Clinical Study';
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
      koukiRecords: $ObjectMetadata.Link<KoukiKiroku, true>;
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
       *   display name: 'KenkyuuMeisho'
       */
      kenkyuuMeisho: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikenBango'
       */
      shikenBango: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikenKaidan'
       */
      shikenKaidan: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikenKaishi'
       */
      shikenKaishi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikenShuuryou'
       */
      shikenShuuryou: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikenSoudan'
       */
      shikenSoudan: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RinshouKyouju';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RinshouKyouju = {
  type: 'object',
  apiName: 'RinshouKyouju',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RinshouKyouju',
  },
} satisfies RinshouKyouju & { internalDoNotUseMetadata: { rid: string } } as RinshouKyouju;
