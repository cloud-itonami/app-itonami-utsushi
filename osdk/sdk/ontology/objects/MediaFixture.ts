import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace MediaFixture {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'chromaSubsampling'
    | 'containerFormat'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fixtureId'
    | 'fixturePath'
    | 'governanceStatus'
    | 'hasReferenceYuv'
    | 'kernelId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly kernels: $SingleLinkAccessor<CodecKernel>;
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
     *   display name: 'ChromaSubsampling'
     */
    readonly chromaSubsampling: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContainerFormat'
     */
    readonly containerFormat: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FixtureId'
     */
    readonly fixtureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FixturePath'
     */
    readonly fixturePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasReferenceYuv'
     */
    readonly hasReferenceYuv: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KernelId'
     */
    readonly kernelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MediaFixture, MediaFixture.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MediaFixture.Props = keyof MediaFixture.Props,
  > = $Osdk.Instance<MediaFixture, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MediaFixture.Props = keyof MediaFixture.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MediaFixture extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MediaFixture';
  primaryKeyApiName: 'fixtureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MediaFixture.ObjectSet;
    props: MediaFixture.Props;
    linksType: MediaFixture.Links;
    strictProps: MediaFixture.StrictProps;
    requiredProps: 'fixtureId';
    apiName: 'MediaFixture';
    description: 'A test fixture file (H.264/MP4 container or reference YUV) used for codec encode/decode validation.';
    displayName: 'Media Fixture';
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
      kernels: $ObjectMetadata.Link<CodecKernel, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fixtureId';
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
       *   display name: 'ChromaSubsampling'
       */
      chromaSubsampling: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContainerFormat'
       */
      containerFormat: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FixtureId'
       */
      fixtureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FixturePath'
       */
      fixturePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasReferenceYuv'
       */
      hasReferenceYuv: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KernelId'
       */
      kernelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MediaFixture';
    status: 'ACTIVE';
    titleProperty: 'fixtureId';
    type: 'object';
    visibility: undefined;
  };
}

export const MediaFixture = {
  type: 'object',
  apiName: 'MediaFixture',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fixtureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MediaFixture',
  },
} satisfies MediaFixture & { internalDoNotUseMetadata: { rid: string } } as MediaFixture;
