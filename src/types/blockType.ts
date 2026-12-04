export const BLOCK_TYPES = ["tasks", "books", "finance", "statistics", "history"] as const;

export type BlockType = (typeof BLOCK_TYPES)[number];

export function isBlockType(value: string | null): value is BlockType {
  return value !== null && (BLOCK_TYPES as readonly string[]).includes(value);
}
