import { v2 as cloudinary } from "cloudinary";

function ensureCloudinaryConfigured() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary environment variables (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are missing."
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return { cloudName, apiKey, apiSecret };
}

export interface SignedUploadParams {
  timestamp: number;
  signature: string;
  apiKey: string;
  cloudName: string;
  folder: string;
}

/**
 * Ensures a folder path exists in the Cloudinary Media Library (best-effort).
 */
export async function ensureCloudinaryFolder(folder: string): Promise<void> {
  if (!folder) return;
  try {
    ensureCloudinaryConfigured();
    await cloudinary.api.create_folder(folder);
  } catch {
    // Ignore if folder already exists or permissions restrict folder creation
  }
}

/**
 * Generates signed upload parameters so the client can upload directly to Cloudinary
 * without ever exposing CLOUDINARY_API_SECRET.
 */
export function generateSignedUploadParams(
  folder = "nimantrika/invitations"
): SignedUploadParams {
  const { cloudName, apiKey, apiSecret } = ensureCloudinaryConfigured();
  const timestamp = Math.round(Date.now() / 1000);

  const paramsToSign = {
    folder,
    timestamp,
  };

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return {
    timestamp,
    signature,
    apiKey,
    cloudName,
    folder,
  };
}

/**
 * Deletes an array of Cloudinary assets by publicId. Fails gracefully per asset.
 */
export async function deleteCloudinaryAssets(publicIds: string[]): Promise<void> {
  const validIds = publicIds.filter((id) => Boolean(id && id.trim()));
  if (validIds.length === 0) return;

  try {
    ensureCloudinaryConfigured();
    await cloudinary.api.delete_resources(validIds);
  } catch (error) {
    console.error("Failed to clean up Cloudinary assets:", error);
  }
}

/**
 * Builds an optimized Cloudinary delivery URL when given a URL or publicId.
 */
export function getOptimizedImageUrl(url: string, width = 1200): string {
  if (!url) return "";
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
}
