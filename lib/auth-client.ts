'use client';

import { createAuthClient } from 'better-auth/react';

function getAuthBaseUrl() {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_AUTH_URL ||
    'http://localhost:3000'
  ).replace(/\/+$/, '');
}

export const authClient = createAuthClient({
  baseURL: getAuthBaseUrl(),
  fetchOptions: {
    credentials: 'include',
  },
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;

function getCallbackURL(path = '/') {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'http://localhost:3000';
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function signInWithGoogle(callbackURL = '/') {
  return authClient.signIn.social({
    provider: 'google',
    callbackURL: getCallbackURL(callbackURL),
  });
}

export async function registerWithEmail(params: {
  name: string;
  email: string;
  password: string;
  image?: string;
  callbackURL?: string;
}) {
  return authClient.signUp.email({
    name: params.name,
    email: params.email,
    password: params.password,
    image: params.image,
    callbackURL: getCallbackURL(params.callbackURL ?? '/'),
  });
}

export async function loginWithEmail(params: {
  email: string;
  password: string;
  rememberMe?: boolean;
  callbackURL?: string;
}) {
  return authClient.signIn.email({
    email: params.email,
    password: params.password,
    rememberMe: params.rememberMe ?? true,
    callbackURL: getCallbackURL(params.callbackURL ?? '/'),
  });
}
