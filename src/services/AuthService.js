import { authApi } from "./api";

const AUTH_ENDPOINTS = {
  REGISTER: "/registerUser",
  LOGIN: "/validateUser",
};

const handleError = (error, fallbackMessage) => ({
  success: false,
  message: error.response?.data?.message || fallbackMessage,
  status: error.response?.status || null,
});


const signup = async (user) => {
  try {
    const { data } = await authApi.post(AUTH_ENDPOINTS.REGISTER, user);
    return { success: true, data };
  } catch (error) {
    return handleError(error, "Registration failed. Please try again.");
  }
};

const login = async (emailId, password) => {
  try {
    const { data } = await authApi.post(AUTH_ENDPOINTS.LOGIN, null, { params: { emailId, password } });
    return { success: true, data };
  } catch (error) {
    return handleError(error, "Invalid credentials. Please try again.");
  }
};

export { signup, login };
