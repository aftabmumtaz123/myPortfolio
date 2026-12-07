import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";

const configured = Boolean(env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET);
if (configured) cloudinary.config({ cloud_name: env.CLOUDINARY_CLOUD_NAME, api_key: env.CLOUDINARY_API_KEY, api_secret: env.CLOUDINARY_API_SECRET, secure: true });

export function uploadImage(buffer: Buffer, folder = "devstak/projects"): Promise<{ url: string; publicId: string; width?: number; height?: number }> {
  if (!configured) throw new ApiError(503, "Image uploads are not configured. Add the Cloudinary environment variables.");
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "image", transformation: [{ width: 2000, height: 2000, crop: "limit" }, { quality: "auto", fetch_format: "auto" }] }, (error, result) => {
      if (error || !result) return reject(new ApiError(502, "The image could not be uploaded to Cloudinary."));
      resolve({ url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height });
    });
    stream.end(buffer);
  });
}
