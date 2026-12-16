import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace shouhaiToroku {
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
    shouhaiBangou: {
      displayName: 'ShouhaiBangou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shouhaiBi: {
      displayName: 'ShouhaiBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shouhaiKakaku: {
      displayName: 'ShouhaiKakaku';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shouhaiKikan: {
      displayName: 'ShouhaiKikan';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shouhaiRui: {
      displayName: 'ShouhaiRui';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shouhaiSuugou: {
      displayName: 'ShouhaiSuugou';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a regulatory recall registration for a Kampo product requiring market withdrawal.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shouhaiBangou: ActionParam.PrimitiveType<'string'>;

    readonly shouhaiBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shouhaiKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly shouhaiKikan?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shouhaiRui: ActionParam.PrimitiveType<'string'>;

    readonly shouhaiSuugou?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a regulatory recall registration for a Kampo product requiring market withdrawal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: shouhaiToroku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<shouhaiToroku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a regulatory recall registration for a Kampo product requiring market withdrawal.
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
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} shouhaiBangou
 * @param {ActionParam.PrimitiveType<"timestamp">} shouhaiBi
 * @param {ActionParam.PrimitiveType<"double">} [shouhaiKakaku]
 * @param {ActionParam.PrimitiveType<"integer">} [shouhaiKikan]
 * @param {ActionParam.PrimitiveType<"string">} shouhaiRui
 * @param {ActionParam.PrimitiveType<"integer">} [shouhaiSuugou]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface shouhaiToroku extends ActionDefinition<shouhaiToroku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'shouhaiToroku';
    description: 'Create a regulatory recall registration for a Kampo product requiring market withdrawal.';
    displayName: 'Register Recall';
    modifiedEntities: {
      ShouhaiToroku: {
        created: true;
        modified: false;
      };
    };
    parameters: shouhaiToroku.ParamsDefinition;
    rid: 'ri.action.shouhai-toroku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'shouhai-toroku';

    signatures: shouhaiToroku.Signatures;
  };
  apiName: 'shouhaiToroku';
  type: 'action';
  unsanitizedApiName: 'shouhai-toroku';
  osdkMetadata: typeof $osdkMetadata;
}

export const shouhaiToroku: shouhaiToroku = {
  apiName: 'shouhaiToroku',
  type: 'action',
  unsanitizedApiName: 'shouhai-toroku',
  osdkMetadata: $osdkMetadata,
};
