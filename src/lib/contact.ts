export const isEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPhone = (value: string) =>
  /^\+?[\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));

export const getEmailHref = (email: string) =>
  `mailto:${email.split("@").map(encodeURIComponent).join("@")}`;

export const getPhoneHref = (phone: string) =>
  `tel:${phone.replace(/[^\d+]/g, "")}`;
