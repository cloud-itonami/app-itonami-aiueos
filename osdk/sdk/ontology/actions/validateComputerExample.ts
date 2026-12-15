import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateComputerExample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ednConfigPath: {
      displayName: 'EdnConfigPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    exampleName: {
      displayName: 'ExampleName';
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
    hasBackingContainer: {
      displayName: 'HasBackingContainer';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    watSourcePath: {
      displayName: 'WatSourcePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs validation checks on a computer example's EDN config and WAT source for correctness.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ednConfigPath: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exampleName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasBackingContainer?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly watSourcePath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs validation checks on a computer example's EDN config and WAT source for correctness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateComputerExample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateComputerExample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs validation checks on a computer example's EDN config and WAT source for correctness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} ednConfigPath
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} exampleName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasBackingContainer]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} watSourcePath
 */
export interface validateComputerExample extends ActionDefinition<validateComputerExample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateComputerExample';
    description: "Runs validation checks on a computer example's EDN config and WAT source for correctness.";
    displayName: 'Validate Computer Example';
    modifiedEntities: {
      ComputerExample: {
        created: true;
        modified: false;
      };
    };
    parameters: validateComputerExample.ParamsDefinition;
    rid: 'ri.action.validate-computer-example';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-computer-example';

    signatures: validateComputerExample.Signatures;
  };
  apiName: 'validateComputerExample';
  type: 'action';
  unsanitizedApiName: 'validate-computer-example';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateComputerExample: validateComputerExample = {
  apiName: 'validateComputerExample',
  type: 'action',
  unsanitizedApiName: 'validate-computer-example',
  osdkMetadata: $osdkMetadata,
};
