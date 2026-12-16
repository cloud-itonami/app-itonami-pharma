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
    shinsaKekka: {
      displayName: 'ShinsaKekka';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shinseiBangou: {
      displayName: 'ShinseiBangou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shinseiBi: {
      displayName: 'ShinseiBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shinseiBunrui: {
      displayName: 'ShinseiBunrui';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shouhinBi: {
      displayName: 'ShouhinBi';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shouhinKikan: {
      displayName: 'ShouhinKikan';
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
   * Submit a regulatory approval or renewal application for a Kampo product to PMDA.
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

    readonly shinsaKekka?: ActionParam.PrimitiveType<'string'> | null;

    readonly shinseiBangou: ActionParam.PrimitiveType<'string'>;

    readonly shinseiBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shinseiBunrui: ActionParam.PrimitiveType<'string'>;

    readonly shouhinBi?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shouhinKikan?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a regulatory approval or renewal application for a Kampo product to PMDA.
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
 * Submit a regulatory approval or renewal application for a Kampo product to PMDA.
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
 * @param {ActionParam.PrimitiveType<"string">} [shinsaKekka]
 * @param {ActionParam.PrimitiveType<"string">} shinseiBangou
 * @param {ActionParam.PrimitiveType<"timestamp">} shinseiBi
 * @param {ActionParam.PrimitiveType<"string">} shinseiBunrui
 * @param {ActionParam.PrimitiveType<"timestamp">} [shouhinBi]
 * @param {ActionParam.PrimitiveType<"integer">} [shouhinKikan]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface koukiShinsei extends ActionDefinition<koukiShinsei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'koukiShinsei';
    description: 'Submit a regulatory approval or renewal application for a Kampo product to PMDA.';
    displayName: 'File Approval Application';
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
