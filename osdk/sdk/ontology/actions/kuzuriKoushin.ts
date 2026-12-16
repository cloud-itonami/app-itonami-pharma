import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace kuzuriKoushin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainMeishou: {
      displayName: 'ChainMeishou';
      multiplicity: false;
      nullable: false;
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
    kankatsuKikan: {
      displayName: 'KankatsuKikan';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    keizaiBi: {
      displayName: 'KeizaiBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    shouhinSuugou: {
      displayName: 'ShouhinSuugou';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unsouKikan: {
      displayName: 'UnsouKikan';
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
   * Update the status or parameters of an existing distribution chain record.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainMeishou: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kankatsuKikan?: ActionParam.PrimitiveType<'integer'> | null;

    readonly keizaiBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shouhinKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly shouhinSuugou: ActionParam.PrimitiveType<'integer'>;

    readonly unsouKikan?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the status or parameters of an existing distribution chain record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: kuzuriKoushin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<kuzuriKoushin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the status or parameters of an existing distribution chain record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chainMeishou
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [kankatsuKikan]
 * @param {ActionParam.PrimitiveType<"timestamp">} keizaiBi
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [shouhinKakaku]
 * @param {ActionParam.PrimitiveType<"integer">} shouhinSuugou
 * @param {ActionParam.PrimitiveType<"integer">} [unsouKikan]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface kuzuriKoushin extends ActionDefinition<kuzuriKoushin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'kuzuriKoushin';
    description: 'Update the status or parameters of an existing distribution chain record.';
    displayName: 'Update Distribution Chain';
    modifiedEntities: {
      KuzuriChain: {
        created: true;
        modified: false;
      };
    };
    parameters: kuzuriKoushin.ParamsDefinition;
    rid: 'ri.action.kuzuri-koushin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'kuzuri-koushin';

    signatures: kuzuriKoushin.Signatures;
  };
  apiName: 'kuzuriKoushin';
  type: 'action';
  unsanitizedApiName: 'kuzuri-koushin';
  osdkMetadata: typeof $osdkMetadata;
}

export const kuzuriKoushin: kuzuriKoushin = {
  apiName: 'kuzuriKoushin',
  type: 'action',
  unsanitizedApiName: 'kuzuri-koushin',
  osdkMetadata: $osdkMetadata,
};
