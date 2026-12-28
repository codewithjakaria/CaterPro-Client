// Contact details from the CaterPro design specification.
export const conciergePhone = "+880 2-9841200";
export const conciergePhoneHref = "tel:+88029841200";

function readSocialUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export const socialLinks = [
  { name: "X", url: readSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_X_URL) },
  { name: "Facebook", url: readSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL) },
  { name: "Instagram", url: readSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL) },
];
