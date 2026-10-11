import { db as supabase } from './db';

const BUCKET_NAME = 'teacher-photos';
const FALLBACK_BUCKET = 'notes-files';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

/**
 * Validates an image file for type (JPG/PNG/WebP) and size (<= 5MB).
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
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
 * Uploads teacher profile photo using a stable, unique path based on teacher ID:
 * `teachers/{teacherId}/profile.{ext}`
 *
 * 1. Primary: Supabase Storage bucket 'teacher-photos' (public)
 * 2. Fallback: Supabase Storage bucket 'notes-files' (with 10-year signed URL)
 *
 * To avoid RLS policy violation on storage update (where bucket has no UPDATE policy),
 * any existing file at that path is removed first before uploading as a fresh insert.
 */
export async function uploadTeacherPhoto(file: File, teacherId: string): Promise<string> {
  let ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  if (ext === 'jpeg') ext = 'jpg';
  const filePath = `teachers/${teacherId}/profile.${ext}`;
  const contentType = file.type || (ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg');

  let uploaded = false;
  let finalUrl: string | null = null;
  let lastError: Error | null = null;

  // 1. Try primary Supabase storage bucket 'teacher-photos'
  try {
    // Delete any existing file at filePath first to avoid RLS update violation
    await supabase.storage.from(BUCKET_NAME).remove([filePath]).catch(() => {});

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, { cacheControl: '3600', upsert: true, contentType });

    if (!uploadError) {
      const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
      if (data?.publicUrl) {
        // Add cache-busting timestamp query parameter
        finalUrl = `${data.publicUrl}?t=${Date.now()}`;
        uploaded = true;
      }
    } else {
      console.warn(`Supabase Storage (${BUCKET_NAME}) notice:`, uploadError.message);
      lastError = new Error(uploadError.message);
    }
  } catch (err) {
    console.warn(`Failed uploading to ${BUCKET_NAME}:`, err);
    lastError = err as Error;
  }

  // 2. Try fallback Supabase storage bucket 'notes-files' (existing verified bucket)
  if (!uploaded) {
    try {
      // Remove any existing file at filePath first so upload runs as INSERT (allowed by RLS policy)
      await supabase.storage.from(FALLBACK_BUCKET).remove([filePath]).catch(() => {});

      const { error: notesError } = await supabase.storage
        .from(FALLBACK_BUCKET)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
          contentType,
        });

      if (!notesError) {
        // Create a 10-year signed URL (315360000s) so private bucket objects load in <img> tags with HTTP 200 OK
        const { data: signedData, error: signError } = await supabase.storage
          .from(FALLBACK_BUCKET)
          .createSignedUrl(filePath, 315360000);

        if (!signError && signedData?.signedUrl) {
          finalUrl = signedData.signedUrl;
          uploaded = true;
        } else if (signError) {
          lastError = new Error(signError.message);
        }
      } else {
        console.warn(`Supabase Storage (${FALLBACK_BUCKET}) notice:`, notesError.message);
        lastError = new Error(notesError.message);
      }
    } catch (err) {
      console.warn('Failed uploading to fallback notes-files bucket:', err);
      lastError = err as Error;
    }
  }

  if (!uploaded || !finalUrl) {
    throw new Error(
      lastError?.message || 'Failed to upload photo to Supabase Storage. Please check storage permissions.'
    );
  }

  return finalUrl;
}

/**
 * Removes teacher profile photo from Supabase Storage if it was stored there.
 */
export async function deleteTeacherPhoto(
  photoUrl: string | null | undefined,
  teacherId?: string
): Promise<void> {
  const pathsToRemove: string[] = [];

  if (photoUrl && typeof photoUrl === 'string') {
    if (photoUrl.includes(`/${BUCKET_NAME}/`)) {
      const path = photoUrl.split(`/${BUCKET_NAME}/`)[1]?.split('?')[0];
      if (path) pathsToRemove.push(decodeURIComponent(path));
    }
    if (photoUrl.includes(`/${FALLBACK_BUCKET}/`)) {
      const path = photoUrl.split(`/${FALLBACK_BUCKET}/`)[1]?.split('?')[0];
      if (path) pathsToRemove.push(decodeURIComponent(path));
    }
  }

  if (teacherId) {
    pathsToRemove.push(
      `teachers/${teacherId}/profile.jpg`,
      `teachers/${teacherId}/profile.jpeg`,
      `teachers/${teacherId}/profile.png`,
      `teachers/${teacherId}/profile.webp`
    );
  }

  const uniquePaths = Array.from(new Set(pathsToRemove));

  if (uniquePaths.length > 0) {
    try {
      await Promise.allSettled([
        supabase.storage.from(BUCKET_NAME).remove(uniquePaths),
        supabase.storage.from(FALLBACK_BUCKET).remove(uniquePaths),
      ]);
    } catch (err) {
      console.warn('Error deleting photo from storage:', err);
    }
  }
}

/**
 * Ensures a teacher photo URL is readable.
 * If it points to an unauthenticated/broken public URL on a private bucket,
 * generates a fresh 10-year signed URL for it.
 */
export async function ensureValidPhotoUrl(photoUrl: string | null | undefined): Promise<string | null> {
  if (!photoUrl) return null;

  // If it's a broken public URL to notes-files (or unsigned), convert to 10-year signed URL
  if (photoUrl.includes('/notes-files/') && !photoUrl.includes('/object/sign/')) {
    const path = photoUrl.split('/notes-files/')[1]?.split('?')[0];
    if (path) {
      try {
        const { data } = await supabase.storage
          .from(FALLBACK_BUCKET)
          .createSignedUrl(decodeURIComponent(path), 315360000);
        if (data?.signedUrl) {
          return data.signedUrl;
        }
      } catch (err) {
        console.warn('Failed to sign notes-files URL:', err);
      }
    }
  }

  return photoUrl;
}
