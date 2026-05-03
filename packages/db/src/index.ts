export type EntityId = string & { readonly __brand: "EntityId" };

export function asEntityId(value: string): EntityId {
  if (!value.trim()) {
    throw new Error("EntityId cannot be empty");
  }
  return value as EntityId;
}
