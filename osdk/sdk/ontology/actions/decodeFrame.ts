import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decodeFrame {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    codecName: {
      displayName: 'CodecName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentCid: {
      displayName: 'ContentCid';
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
    frameIndex: {
      displayName: 'FrameIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isKeyframe: {
      displayName: 'IsKeyframe';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    timestampMs: {
      displayName: 'TimestampMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Invoke the capability-gated codec kernel to decode a raw bitstream segment into a MediaFrame.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly codecName: ActionParam.PrimitiveType<'string'>;

    readonly contentCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameIndex: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isKeyframe?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly timestampMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the capability-gated codec kernel to decode a raw bitstream segment into a MediaFrame.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decodeFrame.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decodeFrame.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the capability-gated codec kernel to decode a raw bitstream segment into a MediaFrame.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"string">} codecName
 * @param {ActionParam.PrimitiveType<"string">} contentCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameIndex
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isKeyframe]
 * @param {ActionParam.PrimitiveType<"double">} [timestampMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decodeFrame extends ActionDefinition<decodeFrame.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decodeFrame';
    description: 'Invoke the capability-gated codec kernel to decode a raw bitstream segment into a MediaFrame.';
    displayName: 'Decode Frame';
    modifiedEntities: {
      MediaFrame: {
        created: true;
        modified: false;
      };
    };
    parameters: decodeFrame.ParamsDefinition;
    rid: 'ri.action.decode-frame';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decode-frame';

    signatures: decodeFrame.Signatures;
  };
  apiName: 'decodeFrame';
  type: 'action';
  unsanitizedApiName: 'decode-frame';
  osdkMetadata: typeof $osdkMetadata;
}

export const decodeFrame: decodeFrame = {
  apiName: 'decodeFrame',
  type: 'action',
  unsanitizedApiName: 'decode-frame',
  osdkMetadata: $osdkMetadata,
};
