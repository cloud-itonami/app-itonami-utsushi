import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MediaPipeline } from './MediaPipeline.js';
import type { MediaFixture } from './MediaFixture.js';
import type { CapabilityPolicy } from './CapabilityPolicy.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CodecKernel {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'capabilityTier'
    | 'codecName'
    | 'createdAt'
    | 'decodeCostMicroseconds'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostWordBound'
    | 'kernelId'
    | 'ontologyVerificationState'
    | 'pipelineId'
    | 'policyId'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fixtures: MediaFixture.ObjectSet;
    readonly pipelines: $SingleLinkAccessor<MediaPipeline>;
    readonly policies: $SingleLinkAccessor<CapabilityPolicy>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapabilityTier'
     */
    readonly capabilityTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CodecName'
     */
    readonly codecName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecodeCostMicroseconds'
     */
    readonly decodeCostMicroseconds: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HostWordBound'
     */
    readonly hostWordBound: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KernelId'
     */
    readonly kernelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineId'
     */
    readonly pipelineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CodecKernel, CodecKernel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodecKernel.Props = keyof CodecKernel.Props,
  > = $Osdk.Instance<CodecKernel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CodecKernel.Props = keyof CodecKernel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CodecKernel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CodecKernel';
  primaryKeyApiName: 'kernelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CodecKernel.ObjectSet;
    props: CodecKernel.Props;
    linksType: CodecKernel.Links;
    strictProps: CodecKernel.StrictProps;
    requiredProps: 'kernelId';
    apiName: 'CodecKernel';
    description: 'An R0 opaque or R1 capability-gated native codec kernel (libavcodec-backed) registered in the utsushi.codec store.';
    displayName: 'Codec Kernel';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      fixtures: $ObjectMetadata.Link<MediaFixture, true>;
      pipelines: $ObjectMetadata.Link<MediaPipeline, false>;
      policies: $ObjectMetadata.Link<CapabilityPolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'kernelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapabilityTier'
       */
      capabilityTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CodecName'
       */
      codecName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecodeCostMicroseconds'
       */
      decodeCostMicroseconds: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HostWordBound'
       */
      hostWordBound: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KernelId'
       */
      kernelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineId'
       */
      pipelineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CodecKernel';
    status: 'ACTIVE';
    titleProperty: 'kernelId';
    type: 'object';
    visibility: undefined;
  };
}

export const CodecKernel = {
  type: 'object',
  apiName: 'CodecKernel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'kernelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CodecKernel',
  },
} satisfies CodecKernel & { internalDoNotUseMetadata: { rid: string } } as CodecKernel;
