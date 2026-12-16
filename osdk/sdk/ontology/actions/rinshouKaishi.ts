import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rinshouKaishi {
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
    kaishiBi: {
      displayName: 'KaishiBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    kanjaSuugou: {
      displayName: 'KanjaSuugou';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    kenkyuuMeishou: {
      displayName: 'KenkyuuMeishou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kenkyuuShurui: {
      displayName: 'KenkyuuShurui';
      multiplicity: false;
      nullable: false;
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
    shouhinKakaku: {
      displayName: 'ShouhinKakaku';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shuuryouBi: {
      displayName: 'ShuuryouBi';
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
  };

  /**
   * Open a new clinical study record for efficacy or safety evaluation of a Kampo product.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kaishiBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly kanjaSuugou?: ActionParam.PrimitiveType<'integer'> | null;

    readonly kenkyuuMeishou: ActionParam.PrimitiveType<'string'>;

    readonly kenkyuuShurui: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shouhinKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly shuuryouBi?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new clinical study record for efficacy or safety evaluation of a Kampo product.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rinshouKaishi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rinshouKaishi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new clinical study record for efficacy or safety evaluation of a Kampo product.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} kaishiBi
 * @param {ActionParam.PrimitiveType<"integer">} [kanjaSuugou]
 * @param {ActionParam.PrimitiveType<"string">} kenkyuuMeishou
 * @param {ActionParam.PrimitiveType<"string">} kenkyuuShurui
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [shouhinKakaku]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shuuryouBi]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rinshouKaishi extends ActionDefinition<rinshouKaishi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rinshouKaishi';
    description: 'Open a new clinical study record for efficacy or safety evaluation of a Kampo product.';
    displayName: 'Initiate Clinical Study';
    modifiedEntities: {
      RinshouKyouju: {
        created: true;
        modified: false;
      };
    };
    parameters: rinshouKaishi.ParamsDefinition;
    rid: 'ri.action.rinshou-kaishi';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rinshou-kaishi';

    signatures: rinshouKaishi.Signatures;
  };
  apiName: 'rinshouKaishi';
  type: 'action';
  unsanitizedApiName: 'rinshou-kaishi';
  osdkMetadata: typeof $osdkMetadata;
}

export const rinshouKaishi: rinshouKaishi = {
  apiName: 'rinshouKaishi',
  type: 'action',
  unsanitizedApiName: 'rinshou-kaishi',
  osdkMetadata: $osdkMetadata,
};
