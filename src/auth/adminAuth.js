const ADMIN_TOKEN_KEY = "sinar-baru-admin-token";

export const getAdminToken = () => sessionStorage.getItem(ADMIN_TOKEN_KEY);

export const saveAdminToken = (token) => {
  if (!token) {
    throw new Error("Token admin tidak ditemukan.");
  }
  sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
};

export const clearAdminToken = () => {
  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
};

export const isAdminTokenValid = (token = getAdminToken()) => {
  if (!token) return false;

  try {
    const encodedPayload = token.split(".")[1];
    if (!encodedPayload) return false;

    const base64Payload = encodedPayload
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(encodedPayload.length / 4) * 4, "=");
    const claims = JSON.parse(atob(base64Payload));

    return Number.isFinite(claims.exp) && claims.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export const requireAdminToken = () => {
  const token = getAdminToken();
  if (!isAdminTokenValid(token)) {
    clearAdminToken();
    throw new Error("Sesi admin berakhir. Silakan masuk kembali.");
  }
  return token;
};
