import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachFixtureToKernel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chromaSubsampling: {
      displayName: 'ChromaSubsampling';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fixtureId: {
      displayName: 'FixtureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fixturePath: {
      displayName: 'FixturePath';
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
    hasReferenceYuv: {
      displayName: 'HasReferenceYuv';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kernelId: {
      displayName: 'KernelId';
      multiplicity: false;
      nullable: true;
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
   * Link a media fixture to a codec kernel for encode/decode validation, optionally specifying chroma subsampling expectations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chromaSubsampling?: ActionParam.PrimitiveType<'string'> | null;

    readonly containerFormat: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fixtureId: ActionParam.PrimitiveType<'string'>;

    readonly fixturePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasReferenceYuv: ActionParam.PrimitiveType<'boolean'>;

    readonly kernelId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a media fixture to a codec kernel for encode/decode validation, optionally specifying chroma subsampling expectations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachFixtureToKernel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachFixtureToKernel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a media fixture to a codec kernel for encode/decode validation, optionally specifying chroma subsampling expectations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [chromaSubsampling]
 * @param {ActionParam.PrimitiveType<"string">} containerFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fixtureId
 * @param {ActionParam.PrimitiveType<"string">} fixturePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasReferenceYuv
 * @param {ActionParam.PrimitiveType<"string">} [kernelId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachFixtureToKernel extends ActionDefinition<attachFixtureToKernel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachFixtureToKernel';
    description: 'Link a media fixture to a codec kernel for encode/decode validation, optionally specifying chroma subsampling expectations.';
    displayName: 'Attach Fixture to Kernel';
    modifiedEntities: {
      MediaFixture: {
        created: true;
        modified: false;
      };
    };
    parameters: attachFixtureToKernel.ParamsDefinition;
    rid: 'ri.action.attach-fixture-to-kernel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-fixture-to-kernel';

    signatures: attachFixtureToKernel.Signatures;
  };
  apiName: 'attachFixtureToKernel';
  type: 'action';
  unsanitizedApiName: 'attach-fixture-to-kernel';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachFixtureToKernel: attachFixtureToKernel = {
  apiName: 'attachFixtureToKernel',
  type: 'action',
  unsanitizedApiName: 'attach-fixture-to-kernel',
  osdkMetadata: $osdkMetadata,
};
