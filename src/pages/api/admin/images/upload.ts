import type { APIRoute } from 'astro';
import {
  ADMIN_JSON_HEADERS,
  createAdminWriteQueue,
  validateAdminFormDataWriteRequest
} from '../../../../lib/admin-console/admin-api';
import {
  AdminImageUploadError,
  uploadAdminBitsImage,
  uploadAdminEssayImage,
  uploadAdminMemoImage
} from '../../../../lib/admin-console/image-upload';
import { isAdminImageCloudStorageEnabled } from '../../../../lib/admin-console/image-cloud-storage';
import {
  createAdminImageCloudError,
  logAdminImageCloudError,
  toAdminImageErrorPayload
} from '../../../../lib/admin-console/image-upload-error';
import {
  isAdminContentImageUploadCollectionKey,
  type AdminContentImageUploadCollectionKey
} from '../../../../lib/admin-console/content-collections';

const JSON_HEADERS = ADMIN_JSON_HEADERS;
const DEV_ONLY_NOT_FOUND_RESPONSE = new Response('Not Found', { status: 404 });
const METHOD_NOT_ALLOWED_RESPONSE = new Response('Method Not Allowed', {
  status: 405,
  headers: {
    allow: 'POST',
    'cache-control': 'no-store'
  }
});

const createJsonResponse = (status: number, payload: unknown): Response =>
  new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: JSON_HEADERS
  });

const createCloudInvalidRequestResponse = (
  status: number,
  errors: string | readonly string[]
): Response => {
  const normalizedErrors = typeof errors === 'string' ? [errors] : [...errors];
  const cloudError = new AdminImageUploadError(
    normalizedErrors[0] ?? 'Invalid cloud image request. Check the parameters and try again.',
    status,
    {
      code: 'cloud_invalid_request',
      outcome: 'failed_known'
    }
  );
  return createJsonResponse(status, {
    ...toAdminImageErrorPayload(cloudError),
    errors: normalizedErrors
  });
};

const getRequiredText = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

const getRequiredFile = (formData: FormData, key: string): File | null => {
  const value = formData.get(key);
  return value instanceof File ? value : null;
};

const withAdminImageUploadLock = createAdminWriteQueue();

const uploaders = {
  essay: uploadAdminEssayImage,
  bits: uploadAdminBitsImage,
  memo: uploadAdminMemoImage
} as const satisfies Record<AdminContentImageUploadCollectionKey, typeof uploadAdminEssayImage>;

export const GET: APIRoute = async () => {
  if (!import.meta.env.DEV && !process.env.VITEST) {
    return DEV_ONLY_NOT_FOUND_RESPONSE.clone();
  }

  return METHOD_NOT_ALLOWED_RESPONSE.clone();
};

export const POST: APIRoute = async ({ request, url }) => {
  if (!import.meta.env.DEV && !process.env.VITEST) {
    return DEV_ONLY_NOT_FOUND_RESPONSE.clone();
  }

  const requestError = validateAdminFormDataWriteRequest(request, url, 'Admin Images upload');
  if (requestError) {
    return isAdminImageCloudStorageEnabled()
      ? createCloudInvalidRequestResponse(requestError.status, requestError.error)
      : createJsonResponse(requestError.status, {
          ok: false,
          errors: [requestError.error]
        });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return isAdminImageCloudStorageEnabled()
      ? createCloudInvalidRequestResponse(400, 'Upload request must use valid multipart/form-data')
      : createJsonResponse(400, {
          ok: false,
          errors: ['Upload request must use valid multipart/form-data']
        });
  }

  const collection = getRequiredText(formData, 'collection');
  const entryId = getRequiredText(formData, 'entryId');
  const file = getRequiredFile(formData, 'image');
  const errors: string[] = [];

  if (!isAdminContentImageUploadCollectionKey(collection)) {
    errors.push('Uploads are available for essay images, memo images, and bit images');
  }
  if (!entryId) {
    errors.push('Upload request must include entryId');
  }
  if (!file) {
    errors.push('Upload request must include an image file');
  }

  if (errors.length > 0 || !file || !isAdminContentImageUploadCollectionKey(collection)) {
    return isAdminImageCloudStorageEnabled()
      ? createCloudInvalidRequestResponse(400, errors)
      : createJsonResponse(400, {
          ok: false,
          errors
        });
  }

  return withAdminImageUploadLock(async () => {
    try {
      const result = await uploaders[collection]({ entryId, file });
      return createJsonResponse(200, {
        ok: true,
        result
      });
    } catch (error) {
      if (error instanceof AdminImageUploadError) {
        logAdminImageCloudError('upload', error);
        return createJsonResponse(error.status, toAdminImageErrorPayload(error));
      }

      if (isAdminImageCloudStorageEnabled()) {
        const cloudError = createAdminImageCloudError('cloud_unknown', 'failed_known', error);
        logAdminImageCloudError('upload', cloudError);
        return createJsonResponse(cloudError.status, toAdminImageErrorPayload(cloudError));
      }

      console.error('[astro-whono] Failed to upload admin image:', error);
      return createJsonResponse(500, {
        ok: false,
        errors: ['Could not upload the image. Check local file permissions or the logs.']
      });
    }
  });
};
