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
    kenkyuuMeisho: {
      displayName: 'KenkyuuMeisho';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shikenBango: {
      displayName: 'ShikenBango';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shikenKaidan: {
      displayName: 'ShikenKaidan';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shikenKaishi: {
      displayName: 'ShikenKaishi';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shikenShuuryou: {
      displayName: 'ShikenShuuryou';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shikenSoudan: {
      displayName: 'ShikenSoudan';
      multiplicity: false;
      nullable: false;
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
   * Creates a new clinical study record and sets its status to active with a start date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kenkyuuMeisho: ActionParam.PrimitiveType<'string'>;

    readonly shikenBango: ActionParam.PrimitiveType<'string'>;

    readonly shikenKaidan?: ActionParam.PrimitiveType<'string'> | null;

    readonly shikenKaishi?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shikenShuuryou?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shikenSoudan: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new clinical study record and sets its status to active with a start date.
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
 * Creates a new clinical study record and sets its status to active with a start date.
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
 * @param {ActionParam.PrimitiveType<"string">} kenkyuuMeisho
 * @param {ActionParam.PrimitiveType<"string">} shikenBango
 * @param {ActionParam.PrimitiveType<"string">} [shikenKaidan]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shikenKaishi]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shikenShuuryou]
 * @param {ActionParam.PrimitiveType<"integer">} shikenSoudan
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rinshouKaishi extends ActionDefinition<rinshouKaishi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rinshouKaishi';
    description: 'Creates a new clinical study record and sets its status to active with a start date.';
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
