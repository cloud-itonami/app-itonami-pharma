import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace byouinShouhinHoujuu {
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
    kikakuKakaku: {
      displayName: 'KikakuKakaku';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    saishuuHoujuuBi: {
      displayName: 'SaishuuHoujuuBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shouhinCode: {
      displayName: 'ShouhinCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shousouKaisuu: {
      displayName: 'ShousouKaisuu';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tankaiKikaku: {
      displayName: 'TankaiKikaku';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    zaikoSuugou: {
      displayName: 'ZaikoSuugou';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Record a replenishment event for a hospital pharmacy supply item.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kikakuKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly saishuuHoujuuBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shouhinCode: ActionParam.PrimitiveType<'string'>;

    readonly shousouKaisuu?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tankaiKikaku?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zaikoSuugou: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a replenishment event for a hospital pharmacy supply item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: byouinShouhinHoujuu.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<byouinShouhinHoujuu.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a replenishment event for a hospital pharmacy supply item.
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
 * @param {ActionParam.PrimitiveType<"double">} [kikakuKakaku]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} saishuuHoujuuBi
 * @param {ActionParam.PrimitiveType<"string">} shouhinCode
 * @param {ActionParam.PrimitiveType<"integer">} [shousouKaisuu]
 * @param {ActionParam.PrimitiveType<"string">} [tankaiKikaku]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} zaikoSuugou
 */
export interface byouinShouhinHoujuu extends ActionDefinition<byouinShouhinHoujuu.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'byouinShouhinHoujuu';
    description: 'Record a replenishment event for a hospital pharmacy supply item.';
    displayName: 'Replenish Hospital Supply';
    modifiedEntities: {
      ByouinShouhin: {
        created: true;
        modified: false;
      };
    };
    parameters: byouinShouhinHoujuu.ParamsDefinition;
    rid: 'ri.action.byouin-shouhin-houjuu';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'byouin-shouhin-houjuu';

    signatures: byouinShouhinHoujuu.Signatures;
  };
  apiName: 'byouinShouhinHoujuu';
  type: 'action';
  unsanitizedApiName: 'byouin-shouhin-houjuu';
  osdkMetadata: typeof $osdkMetadata;
}

export const byouinShouhinHoujuu: byouinShouhinHoujuu = {
  apiName: 'byouinShouhinHoujuu',
  type: 'action',
  unsanitizedApiName: 'byouin-shouhin-houjuu',
  osdkMetadata: $osdkMetadata,
};
