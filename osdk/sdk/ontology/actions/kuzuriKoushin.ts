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
    chainMeisho: {
      displayName: 'ChainMeisho';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chainShurui: {
      displayName: 'ChainShurui';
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
    kikouStatus: {
      displayName: 'KikouStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    saishuuKoushin: {
      displayName: 'SaishuuKoushin';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shozaiKoosu: {
      displayName: 'ShozaiKoosu';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tokyoTo: {
      displayName: 'TokyoTo';
      multiplicity: false;
      nullable: false;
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
   * Updates the inventory count and last-update timestamp for a supply chain node.
   */
  export interface Params {
    readonly chainMeisho: ActionParam.PrimitiveType<'string'>;

    readonly chainShurui: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kikouStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly saishuuKoushin?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shozaiKoosu?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tokyoTo: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the inventory count and last-update timestamp for a supply chain node.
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
 * Updates the inventory count and last-update timestamp for a supply chain node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chainMeisho
 * @param {ActionParam.PrimitiveType<"string">} chainShurui
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kikouStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [saishuuKoushin]
 * @param {ActionParam.PrimitiveType<"integer">} [shozaiKoosu]
 * @param {ActionParam.PrimitiveType<"string">} tokyoTo
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface kuzuriKoushin extends ActionDefinition<kuzuriKoushin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'kuzuriKoushin';
    description: 'Updates the inventory count and last-update timestamp for a supply chain node.';
    displayName: 'Update Supply Chain Inventory';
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
