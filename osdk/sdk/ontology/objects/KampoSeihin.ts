import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KoukiKiroku } from './KoukiKiroku.js';
import type { KuzuriChain } from './KuzuriChain.js';
import type { RinshouKyouju } from './RinshouKyouju.js';
import type { ByouinShouhin } from './ByouinShouhin.js';
import type { ShouhaiToroku } from './ShouhaiToroku.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kampoRui'
    | 'kikaku'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'seihinMeishou'
    | 'shouhiKakaku'
    | 'tourokuBi'
    | 'updatedAt'
    | 'validationDigest'
    | 'zaiKenSuugou';

  export interface Links {
    readonly byouinShouhin: $SingleLinkAccessor<ByouinShouhin>;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly koukiKiroku: KoukiKiroku.ObjectSet;
    readonly kuzuriChain: KuzuriChain.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly rinshouKyouju: RinshouKyouju.ObjectSet;
    readonly shouhaiToroku: ShouhaiToroku.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'KampoRui'
     */
    readonly kampoRui: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Kikaku'
     */
    readonly kikaku: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeihinMeishou'
     */
    readonly seihinMeishou: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShouhiKakaku'
     */
    readonly shouhiKakaku: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TourokuBi'
     */
    readonly tourokuBi: $PropType['timestamp'] | undefined;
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
     *   display name: 'ZaiKenSuugou'
     */
    readonly zaiKenSuugou: $PropType['string'] | undefined;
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
    description: 'A registered traditional Japanese medicine (Kampo) product with regulatory classification and formulation details.';
    displayName: 'Kampo Product';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      byouinShouhin: $ObjectMetadata.Link<ByouinShouhin, false>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      koukiKiroku: $ObjectMetadata.Link<KoukiKiroku, true>;
      kuzuriChain: $ObjectMetadata.Link<KuzuriChain, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      rinshouKyouju: $ObjectMetadata.Link<RinshouKyouju, true>;
      shouhaiToroku: $ObjectMetadata.Link<ShouhaiToroku, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'KampoRui'
       */
      kampoRui: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kikaku'
       */
      kikaku: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeihinMeishou'
       */
      seihinMeishou: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShouhiKakaku'
       */
      shouhiKakaku: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TourokuBi'
       */
      tourokuBi: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ZaiKenSuugou'
       */
      zaiKenSuugou: $PropertyDef<'string', 'nullable', 'single'>;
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
