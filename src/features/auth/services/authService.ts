import { apiClient } from "@/lib/api/client";
import type {
  AuthResponse,
  ForgotPasswordInput,
  LoginInput,
  OAuthProvider,
  RegisterInput,
  ResetPasswordInput,
  User,
  VerifyEmailConfirmInput,
} from "../types";

export const authService = {
  login: async (data: LoginInput): Promise<AuthResponse> => {
    const res = await apiClient.post<AuthResponse>("/auth/login", data);
    return res.data;
  },

  register: async (data: RegisterInput): Promise<AuthResponse> => {
    const res = await apiClient.post<AuthResponse>("/auth/register", data);
    return res.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post("/auth/logout");
  },

  getMe: async (): Promise<User> => {
    const res = await apiClient.get<User>("/auth/me");
    return res.data;
  },

  forgotPassword: async (
    data: ForgotPasswordInput,
  ): Promise<{ sent: true }> => {
    await apiClient.post("/auth/forgot-password", data);
    return { sent: true };
  },

  resetPassword: async (data: ResetPasswordInput): Promise<{ ok: true }> => {
    await apiClient.post("/auth/reset-password", data);
    return { ok: true };
  },

  verifyEmailConfirm: async (
    data: VerifyEmailConfirmInput,
  ): Promise<{ verified: true }> => {
    await apiClient.post("/auth/verify-email", data);
    return { verified: true };
  },

  verifyEmailResend: async (): Promise<{ sent: true }> => {
    await apiClient.post("/auth/verify-email/resend");
    return { sent: true };
  },
};

export function oauthStartUrl(
  provider: OAuthProvider,
  redirectTo?: string,
): string {
  const base = apiClient.defaults.baseURL ?? "";
  const url = new URL(`${base}/auth/oauth/${provider}/start`);
  if (redirectTo) url.searchParams.set("redirect_to", redirectTo);
  return url.toString();
}
