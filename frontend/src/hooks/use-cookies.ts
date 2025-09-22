"use client";

export const useCookies = () => {
  const get = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(";").shift();
    }
    return undefined;
  };

  const set = (
    name: string,
    value: string,
    expiresIn: number,
    path: string
  ) => {
    const date = new Date();
    date.setTime(date.getTime() + expiresIn * 1000);
    document.cookie = `${name}=${value};expires=${date.toUTCString()};path=${path}`;
  };

  const remove = (name: string) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  };

  return { get, set, remove };
};
