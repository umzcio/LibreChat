import type { Model } from 'mongoose';
import type { MCPCosmeticOverrideDocument } from '~/types';
import mcpCosmeticOverrideSchema from '~/schema/mcpCosmeticOverride';

export function createMCPCosmeticOverrideModel(
  mongoose: typeof import('mongoose'),
): Model<MCPCosmeticOverrideDocument> {
  return (
    mongoose.models.MCPCosmeticOverride ||
    mongoose.model<MCPCosmeticOverrideDocument>('MCPCosmeticOverride', mcpCosmeticOverrideSchema)
  );
}
