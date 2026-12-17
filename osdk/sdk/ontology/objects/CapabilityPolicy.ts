import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MediaPipeline } from './MediaPipeline.js';
import type { CodecKernel } from './CodecKernel.js';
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

export namespace CapabilityPolicy {
  export type PropertyKeys =
    | 'allowedImports'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforced'
    | 'executionMode'
    | 'gasLimit'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'pipelineId'
    | 'policyId'
    | 'policyScope'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly kernels: CodecKernel.ObjectSet;
    readonly pipelines: $SingleLinkAccessor<MediaPipeline>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllowedImports'
     */
    readonly allowedImports: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Enforced'
     */
    readonly enforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GasLimit'
     */
    readonly gasLimit: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyScope'
     */
    readonly policyScope: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CapabilityPolicy, CapabilityPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapabilityPolicy.Props = keyof CapabilityPolicy.Props,
  > = $Osdk.Instance<CapabilityPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapabilityPolicy.Props = keyof CapabilityPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapabilityPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapabilityPolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapabilityPolicy.ObjectSet;
    props: CapabilityPolicy.Props;
    linksType: CapabilityPolicy.Links;
    strictProps: CapabilityPolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'CapabilityPolicy';
    description: 'A kotoba policy artifact governing which capability-gated host imports are permitted for a given pipeline or kernel.';
    displayName: 'Capability Policy';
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
      kernels: $ObjectMetadata.Link<CodecKernel, true>;
      pipelines: $ObjectMetadata.Link<MediaPipeline, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllowedImports'
       */
      allowedImports: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Enforced'
       */
      enforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GasLimit'
       */
      gasLimit: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyScope'
       */
      policyScope: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CapabilityPolicy';
    status: 'ACTIVE';
    titleProperty: 'policyId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapabilityPolicy = {
  type: 'object',
  apiName: 'CapabilityPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapabilityPolicy',
  },
} satisfies CapabilityPolicy & { internalDoNotUseMetadata: { rid: string } } as CapabilityPolicy;
