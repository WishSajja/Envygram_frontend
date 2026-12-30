import api from "./api";
import type { RegisterFormData } from "../pages/SignUpForm/SignUpForm";
import type { loginFormData } from "../pages/LoginForm/LoginForm";
import type { userDataSchema } from "./userService";

export interface TokenResponse {
    accessToken: string;
    expiresIn: number;
    refreshToken: string;
    user:userDataSchema;
}

export const loginUser = async (
    userData: loginFormData
): Promise<TokenResponse> => {
    const response = await api.post<TokenResponse>(
        "auth/login",
        userData
    );
    return response.data;
};

export const registerUser = async (
    userData: RegisterFormData
): Promise<TokenResponse> => {
    const response = await api.post<TokenResponse>(
        "auth/register",
        userData
    );

    return response.data;
};

export const logoutUser = async () => {
  const response = await api.post("auth/logout", {});
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get<userDataSchema>("auth/me");
  return response.data;
};