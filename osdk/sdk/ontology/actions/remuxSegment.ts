import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace remuxSegment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    byteLength: {
      displayName: 'ByteLength';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    byteOffset: {
      displayName: 'ByteOffset';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    containerFormat: {
      displayName: 'ContainerFormat';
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
    isRemuxed: {
      displayName: 'IsRemuxed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trackId: {
      displayName: 'TrackId';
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
   * Repackage container segments into a new ISO BMFF container without re-encoding.
   */
  export interface Params {
    readonly byteLength?: ActionParam.PrimitiveType<'integer'> | null;

    readonly byteOffset: ActionParam.PrimitiveType<'integer'>;

    readonly containerFormat: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRemuxed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trackId: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Repackage container segments into a new ISO BMFF container without re-encoding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: remuxSegment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<remuxSegment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Repackage container segments into a new ISO BMFF container without re-encoding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [byteLength]
 * @param {ActionParam.PrimitiveType<"integer">} byteOffset
 * @param {ActionParam.PrimitiveType<"string">} containerFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRemuxed]
 * @param {ActionParam.PrimitiveType<"integer">} trackId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface remuxSegment extends ActionDefinition<remuxSegment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'remuxSegment';
    description: 'Repackage container segments into a new ISO BMFF container without re-encoding.';
    displayName: 'Remux Segment';
    modifiedEntities: {
      ContainerSegment: {
        created: true;
        modified: false;
      };
    };
    parameters: remuxSegment.ParamsDefinition;
    rid: 'ri.action.remux-segment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remux-segment';

    signatures: remuxSegment.Signatures;
  };
  apiName: 'remuxSegment';
  type: 'action';
  unsanitizedApiName: 'remux-segment';
  osdkMetadata: typeof $osdkMetadata;
}

export const remuxSegment: remuxSegment = {
  apiName: 'remuxSegment',
  type: 'action',
  unsanitizedApiName: 'remux-segment',
  osdkMetadata: $osdkMetadata,
};
