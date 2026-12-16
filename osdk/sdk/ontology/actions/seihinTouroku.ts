import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seihinTouroku {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    kampoRui: {
      displayName: 'KampoRui';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kikaku: {
      displayName: 'Kikaku';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seihinMeishou: {
      displayName: 'SeihinMeishou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shouhiKakaku: {
      displayName: 'ShouhiKakaku';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    tourokuBi: {
      displayName: 'TourokuBi';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    zaiKenSuugou: {
      displayName: 'ZaiKenSuugou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new Kampo product registration record with initial regulatory classification and formulation details.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kampoRui: ActionParam.PrimitiveType<'string'>;

    readonly kikaku?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seihinMeishou: ActionParam.PrimitiveType<'string'>;

    readonly shouhiKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly tourokuBi?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zaiKenSuugou: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new Kampo product registration record with initial regulatory classification and formulation details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seihinTouroku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seihinTouroku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new Kampo product registration record with initial regulatory classification and formulation details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kampoRui
 * @param {ActionParam.PrimitiveType<"string">} [kikaku]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} seihinMeishou
 * @param {ActionParam.PrimitiveType<"double">} [shouhiKakaku]
 * @param {ActionParam.PrimitiveType<"timestamp">} [tourokuBi]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zaiKenSuugou
 */
export interface seihinTouroku extends ActionDefinition<seihinTouroku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seihinTouroku';
    description: 'Create a new Kampo product registration record with initial regulatory classification and formulation details.';
    displayName: 'Register Kampo Product';
    modifiedEntities: {
      KampoSeihin: {
        created: true;
        modified: false;
      };
    };
    parameters: seihinTouroku.ParamsDefinition;
    rid: 'ri.action.seihin-touroku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seihin-touroku';

    signatures: seihinTouroku.Signatures;
  };
  apiName: 'seihinTouroku';
  type: 'action';
  unsanitizedApiName: 'seihin-touroku';
  osdkMetadata: typeof $osdkMetadata;
}

export const seihinTouroku: seihinTouroku = {
  apiName: 'seihinTouroku',
  type: 'action',
  unsanitizedApiName: 'seihin-touroku',
  osdkMetadata: $osdkMetadata,
};
