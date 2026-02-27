import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_SECRET_KEY;

export const setCookie = (key: string, value: string, options?: object) => {
  const encryptedValue = CryptoJS.AES.encrypt(value, SECRET_KEY).toString();
  Cookies.set(key, encryptedValue, { ...options });
};

export const getCookie = (key: string) => {
  const encryptedValue = Cookies.get(key);
  if (!encryptedValue) return null;

  try {
    const bytes = CryptoJS.AES.decrypt(encryptedValue, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Failed to decrypt cookie:', error);
    return null;
  }
};

export const removeCookie = (key: string) => {
  Cookies.remove(key);
};
