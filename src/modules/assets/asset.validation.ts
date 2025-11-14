import { z } from 'zod';

export const createSignedUrlValidation = z.object({
  fileName: z.string().min(1, 'File name is required.'),
  contentType: z.string().regex(/^[a-z]+\/[a-z0-9\-\.\+]+$/, 'Invalid content type format (e.g., video/mp4, image/jpeg).'),
});

export const getAssetByPathValidation = z.object({
  assetKey: z.string().min(1, 'Asset Key/Path is required.'),
});

export const deleteAssetsValidation = z.object({
  assetKeys: z.array(z.string().min(1, 'Asset Key must be a non-empty string.')).min(1, 'At least one asset key is required for deletion.'),
});


export type CreateSignedUrlInput = z.infer<typeof createSignedUrlValidation>;
export type GetAssetByPathInput = z.infer<typeof getAssetByPathValidation>;
export type DeleteAssetsInput = z.infer<typeof deleteAssetsValidation>;