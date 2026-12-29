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
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '');

  if (!baseUrl) {
    throw new ApiError('Set NEXT_PUBLIC_API_URL to the server URL.');
  }

  return baseUrl + (path.startsWith('/') ? path : '/' + path);
}

export async function apiRequest<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  const url = getApiUrl(path);
  const { body, credentials, ...requestOptions } = options;
  const headers = new Headers(requestOptions.headers);
  headers.set('Accept', 'application/json');

  if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...requestOptions,
      credentials: credentials ?? 'include',
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Cannot reach the CaterPro server. Please try again.');
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(
      'The server returned an unreadable response.',
      response.status,
    );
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
