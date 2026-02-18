const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const auth = {
  getToken() {
    return localStorage.getItem("access_token");
  },
  requireAuth(redirect = true) {
    const token = localStorage.getItem("access_token");
    if (!token && redirect) {
      window.location.href = "login.html";
    }
    return token;
  },
  logout(redirect = true) {
    localStorage.removeItem("access_token");
    if (redirect) {
      window.location.href = "login.html";
    }
  },
};
