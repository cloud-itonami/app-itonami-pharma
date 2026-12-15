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
    byouinMeisho: {
      displayName: 'ByouinMeisho';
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
    shouhaiBango: {
      displayName: 'ShouhaiBango';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shouhaiBun: {
      displayName: 'ShouhaiBun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shouhaiKaisuu: {
      displayName: 'ShouhaiKaisuu';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shouhiKakaku: {
      displayName: 'ShouhiKakaku';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shouhiShaMeisho: {
      displayName: 'ShouhiShaMeisho';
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
  };

  /**
   * Logs a pharmacy dispensation event with prescription details and cost.
   */
  export interface Params {
    readonly byouinMeisho: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly shouhaiBango: ActionParam.PrimitiveType<'string'>;

    readonly shouhaiBun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shouhaiKaisuu: ActionParam.PrimitiveType<'integer'>;

    readonly shouhiKakaku?: ActionParam.PrimitiveType<'double'> | null;

    readonly shouhiShaMeisho?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a pharmacy dispensation event with prescription details and cost.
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
 * Logs a pharmacy dispensation event with prescription details and cost.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} byouinMeisho
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} shouhaiBango
 * @param {ActionParam.PrimitiveType<"timestamp">} [shouhaiBun]
 * @param {ActionParam.PrimitiveType<"integer">} shouhaiKaisuu
 * @param {ActionParam.PrimitiveType<"double">} [shouhiKakaku]
 * @param {ActionParam.PrimitiveType<"string">} [shouhiShaMeisho]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface shouhaiToroku extends ActionDefinition<shouhaiToroku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'shouhaiToroku';
    description: 'Logs a pharmacy dispensation event with prescription details and cost.';
    displayName: 'Record Dispensation';
    modifiedEntities: {
      ByouinShouhin: {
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
