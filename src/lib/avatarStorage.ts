import { db as supabase } from './db';

const BUCKET_NAME = 'teacher-photos';
const FALLBACK_BUCKET = 'notes-files';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

/**
 * Validates profile photo file for format (JPG, PNG, WebP) and size (<= 5MB).
 */
export function validateAvatarFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();
  const validExtension =
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.png') ||
    fileName.endsWith('.webp');

  if (!ALLOWED_TYPES.includes(fileType) && !validExtension) {
    return {
      valid: false,
      error: 'Please select a valid image file (JPG, PNG, or WebP).',
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `Photo is too large (${sizeInMB} MB). Maximum size is 5 MB.`,
    };
  }

  return { valid: true };
}

/**
 * Compresses an image file to a lightweight data URL (max 400x400) for reliable fallback persistence.
 */
function compressImageToDataUrl(file: File, maxDimension = 400, quality = 0.88): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Maintain aspect ratio or square crop
        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(readerEvent.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Failed to load image for compression'));
      img.src = readerEvent.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads user profile photo:
 * 1. Tries Supabase Storage bucket 'teacher-photos'
 * 2. Tries Supabase Storage bucket 'notes-files'
 * 3. Gracefully falls back to high-quality compressed Data URL
 * 
 * Returns the final persistent URL to store in `profiles.avatar_url`.
 */
export async function uploadProfilePhoto(file: File, userId: string): Promise<string> {
  const validation = validateAvatarFile(file);
  if (!validation.valid) {
    throw new Error(validation.error || 'Invalid file');
  }

  let ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  if (ext === 'jpeg') ext = 'jpg';
  const filePath = `avatars/${userId}/profile.${ext}`;
  const contentType = file.type || (ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg');

  let uploadedUrl: string | null = null;

  // 1. Try Supabase Storage 'teacher-photos' (public bucket)
  try {
    await supabase.storage.from(BUCKET_NAME).remove([filePath]).catch(() => {});
    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, { cacheControl: '3600', upsert: true, contentType });

    if (!uploadError) {
      const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
      if (data?.publicUrl) {
        uploadedUrl = `${data.publicUrl}?t=${Date.now()}`;
      }
    }
  } catch (err) {
    console.warn('Storage bucket teacher-photos error:', err);
  }

  // 2. Try Supabase Storage fallback 'notes-files'
  if (!uploadedUrl) {
    try {
      await supabase.storage.from(FALLBACK_BUCKET).remove([filePath]).catch(() => {});
      const { error: notesError } = await supabase.storage
        .from(FALLBACK_BUCKET)
        .upload(filePath, file, { cacheControl: '3600', upsert: true, contentType });

      if (!notesError) {
        const { data: signedData } = await supabase.storage
          .from(FALLBACK_BUCKET)
          .createSignedUrl(filePath, 315360000); // 10 years
        if (signedData?.signedUrl) {
          uploadedUrl = signedData.signedUrl;
        }
      }
    } catch (err) {
      console.warn('Fallback bucket notes-files error:', err);
    }
  }

  // 3. Fallback to resilient compressed Data URL if Supabase storage is unavailable
  if (!uploadedUrl) {
    try {
      uploadedUrl = await compressImageToDataUrl(file);
    } catch (err) {
      console.warn('Data URL compression error:', err);
      // Last resort: raw file reader
      uploadedUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
  }

  // Store in client-side storage as instant cache
  if (uploadedUrl) {
    try {
      localStorage.setItem(`ats_avatar_${userId}`, uploadedUrl);
    } catch (e) {
      console.warn('Local storage cache error:', e);
    }
  }

  return uploadedUrl;
}

/**
 * Gets cached avatar for instant render before network fetch
 */
export function getCachedAvatar(userId?: string): string | null {
  if (!userId) return null;
  try {
    return localStorage.getItem(`ats_avatar_${userId}`);
  } catch {
    return null;
  }
}
