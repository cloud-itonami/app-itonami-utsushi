import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCodecKernel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capabilityTier: {
      displayName: 'CapabilityTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    codecName: {
      displayName: 'CodecName';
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
    decodeCostMicroseconds: {
      displayName: 'DecodeCostMicroseconds';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    hostWordBound: {
      displayName: 'HostWordBound';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kernelId: {
      displayName: 'KernelId';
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
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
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
   * Register a new R0/R1 capability-gated codec kernel into the utsushi.codec store with capability tier and host word binding.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capabilityTier: ActionParam.PrimitiveType<'string'>;

    readonly codecName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decodeCostMicroseconds?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostWordBound: ActionParam.PrimitiveType<'boolean'>;

    readonly kernelId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new R0/R1 capability-gated codec kernel into the utsushi.codec store with capability tier and host word binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCodecKernel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCodecKernel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new R0/R1 capability-gated codec kernel into the utsushi.codec store with capability tier and host word binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} capabilityTier
 * @param {ActionParam.PrimitiveType<"string">} codecName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [decodeCostMicroseconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hostWordBound
 * @param {ActionParam.PrimitiveType<"string">} kernelId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [pipelineId]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCodecKernel extends ActionDefinition<registerCodecKernel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCodecKernel';
    description: 'Register a new R0/R1 capability-gated codec kernel into the utsushi.codec store with capability tier and host word binding.';
    displayName: 'Register Codec Kernel';
    modifiedEntities: {
      CodecKernel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCodecKernel.ParamsDefinition;
    rid: 'ri.action.register-codec-kernel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-codec-kernel';

    signatures: registerCodecKernel.Signatures;
  };
  apiName: 'registerCodecKernel';
  type: 'action';
  unsanitizedApiName: 'register-codec-kernel';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCodecKernel: registerCodecKernel = {
  apiName: 'registerCodecKernel',
  type: 'action',
  unsanitizedApiName: 'register-codec-kernel',
  osdkMetadata: $osdkMetadata,
};
