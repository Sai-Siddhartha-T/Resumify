const API_URL = "http://localhost:5000/api/auth";

/* ================= SIGNUP ================= */
export const signup = async (name, email, password) => {
  const response = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Signup failed");
  }

  // Store token
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};

/* ================= LOGIN ================= */
export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Login failed");
  }

  // Store token
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};

/* ================= LOGOUT ================= */
export const logout = () => {
  localStorage.removeItem("token");
};

/* ================= GET TOKEN ================= */
export const getToken = () => {
  return localStorage.getItem("token");
};
