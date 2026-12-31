export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type ApiOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

function getApiUrl(path: string) {
  const normalizedPath = path.startsWith('/') ? path : '/' + path;
  if (typeof window !== 'undefined') {
    return normalizedPath;
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '');

  if (!baseUrl) {
    throw new ApiError('Set NEXT_PUBLIC_API_URL to the server URL.');
  }

  return baseUrl + normalizedPath;
}

export async function apiRequest<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  const url = getApiUrl(path);
  const { body, credentials, ...requestOptions } = options;
  const headers = new Headers(requestOptions.headers);
  headers.set('Accept', 'application/json');

  const isStringBody = typeof body === 'string';
  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData;

  if (body !== undefined && !isFormData) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...requestOptions,
      credentials: credentials ?? 'include',
      headers,
      body:
        body === undefined
          ? undefined
          : isStringBody || isFormData
            ? (body as BodyInit)
            : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Cannot reach the CaterPro server. Please try again.');
  }

  const rawText = await response.text();
  let data: unknown = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      throw new ApiError(
        response.ok
          ? 'The server returned an unreadable response.'
          : rawText.slice(0, 200) || 'The server request failed.',
        response.status,
      );
    }
  }

  if (!response.ok) {
    const message =
      data &&
      typeof data === 'object' &&
      'message' in data &&
      typeof data.message === 'string'
        ? data.message
        : 'The server request failed.';
    throw new ApiError(message, response.status);
  }

  return data as T;
}
