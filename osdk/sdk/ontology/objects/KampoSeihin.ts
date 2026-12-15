import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RinshouKyouju } from './RinshouKyouju.js';
import type { KuzuriChain } from './KuzuriChain.js';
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

export namespace KampoSeihin {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'katsuyaku'
    | 'romajiMeisho'
    | 'seihinMeisho'
    | 'seisakuKaisha'
    | 'shoutouhi'
    | 'updatedAt'
    | 'validationDigest'
    | 'zaikeiBango';

  export interface Links {
    readonly chainNodes: KuzuriChain.ObjectSet;
    readonly kenkyuuRecords: RinshouKyouju.ObjectSet;
    readonly koukiRecords: KoukiKiroku.ObjectSet;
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
     *   display name: 'Katsuyaku'
     */
    readonly katsuyaku: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RomajiMeisho'
     */
    readonly romajiMeisho: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeihinMeisho'
     */
    readonly seihinMeisho: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeisakuKaisha'
     */
    readonly seisakuKaisha: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Shoutouhi'
     */
    readonly shoutouhi: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ZaikeiBango'
     */
    readonly zaikeiBango: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KampoSeihin, KampoSeihin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KampoSeihin.Props = keyof KampoSeihin.Props,
  > = $Osdk.Instance<KampoSeihin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KampoSeihin.Props = keyof KampoSeihin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KampoSeihin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KampoSeihin';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KampoSeihin.ObjectSet;
    props: KampoSeihin.Props;
    linksType: KampoSeihin.Links;
    strictProps: KampoSeihin.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KampoSeihin';
    description: 'A traditional Japanese herbal medicine (Kampo) or pharmaceutical product managed in the Itonami catalog.';
    displayName: 'Kampo Product';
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
      chainNodes: $ObjectMetadata.Link<KuzuriChain, true>;
      kenkyuuRecords: $ObjectMetadata.Link<RinshouKyouju, true>;
      koukiRecords: $ObjectMetadata.Link<KoukiKiroku, true>;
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
       *   display name: 'Katsuyaku'
       */
      katsuyaku: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RomajiMeisho'
       */
      romajiMeisho: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeihinMeisho'
       */
      seihinMeisho: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeisakuKaisha'
       */
      seisakuKaisha: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Shoutouhi'
       */
      shoutouhi: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ZaikeiBango'
       */
      zaikeiBango: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KampoSeihin';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KampoSeihin = {
  type: 'object',
  apiName: 'KampoSeihin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KampoSeihin',
  },
} satisfies KampoSeihin & { internalDoNotUseMetadata: { rid: string } } as KampoSeihin;
