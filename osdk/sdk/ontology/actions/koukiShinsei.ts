import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace koukiShinsei {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    kesshouBun: {
      displayName: 'KesshouBun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    kourokuShurui: {
      displayName: 'KourokuShurui';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shinsaBun: {
      displayName: 'ShinsaBun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shinsaKesshou: {
      displayName: 'ShinsaKesshou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shoukanBango: {
      displayName: 'ShoukanBango';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shoukanSha: {
      displayName: 'ShoukanSha';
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
   * Submits a new regulatory filing or renewal request and sets status to pending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kesshouBun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly kourokuShurui: ActionParam.PrimitiveType<'string'>;

    readonly shinsaBun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shinsaKesshou: ActionParam.PrimitiveType<'string'>;

    readonly shoukanBango: ActionParam.PrimitiveType<'string'>;

    readonly shoukanSha?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new regulatory filing or renewal request and sets status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: koukiShinsei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<koukiShinsei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new regulatory filing or renewal request and sets status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [kesshouBun]
 * @param {ActionParam.PrimitiveType<"string">} kourokuShurui
 * @param {ActionParam.PrimitiveType<"timestamp">} [shinsaBun]
 * @param {ActionParam.PrimitiveType<"string">} shinsaKesshou
 * @param {ActionParam.PrimitiveType<"string">} shoukanBango
 * @param {ActionParam.PrimitiveType<"string">} [shoukanSha]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface koukiShinsei extends ActionDefinition<koukiShinsei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'koukiShinsei';
    description: 'Submits a new regulatory filing or renewal request and sets status to pending.';
    displayName: 'Submit Regulatory Filing';
    modifiedEntities: {
      KoukiKiroku: {
        created: true;
        modified: false;
      };
    };
    parameters: koukiShinsei.ParamsDefinition;
    rid: 'ri.action.kouki-shinsei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'kouki-shinsei';

    signatures: koukiShinsei.Signatures;
  };
  apiName: 'koukiShinsei';
  type: 'action';
  unsanitizedApiName: 'kouki-shinsei';
  osdkMetadata: typeof $osdkMetadata;
}

export const koukiShinsei: koukiShinsei = {
  apiName: 'koukiShinsei',
  type: 'action',
  unsanitizedApiName: 'kouki-shinsei',
  osdkMetadata: $osdkMetadata,
};
