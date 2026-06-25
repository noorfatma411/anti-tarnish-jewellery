import axiosInstance from "./axiosInstance";

export interface RegisterRequest {
  fullName: string;
  email: string;
  phone: string;
  password?: string;
}

export interface RegisterResponse {
  status: string;
  message: string;
  data: {
    email: string;
  };
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  status: string;
  token: string;
  message: string;
  data: any;
}

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface LoginResponse {
  status: string;
  message: string;
  data: {
    otpRequired: boolean;
    email: string;
  };
}

export interface LogoutResponse {
  status: string;
  message: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  status: string;
  message: string;
}

export interface ResetPasswordRequest {
  email: string;
  password?: string;
  confirmPassword?: string;
}

export interface ResetPasswordResponse {
  status: string;
  message: string;
}

export const registerUser = async (
  data: RegisterRequest,
): Promise<RegisterResponse> => {
  const response = await axiosInstance.post<RegisterResponse>(
    "/auth/register",
    data,
  );
  return response.data;
};

export const verifyOtp = async (
  data: VerifyOtpRequest,
): Promise<VerifyOtpResponse> => {
  const response = await axiosInstance.post<VerifyOtpResponse>(
    "/auth/verify-otp",
    data,
  );
  return response.data;
};

export const loginUser = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>("/auth/login", data);
  return response.data;
};

export const googleLogin = async (data: { idToken: string; role?: string }): Promise<VerifyOtpResponse> => {
  const response = await axiosInstance.post<VerifyOtpResponse>('/auth/google-login', data);
  return response.data;
};

export const logoutUser = async (): Promise<LogoutResponse> => {
  const response = await axiosInstance.get<LogoutResponse>("/auth/logout");
  return response.data;
};

export const forgotPassword = async (
  data: ForgotPasswordRequest,
): Promise<ForgotPasswordResponse> => {
  const response = await axiosInstance.post<ForgotPasswordResponse>(
    "/auth/forgot-password-otp",
    data,
  );
  return response.data;
};

export const resetPassword = async (
  data: ResetPasswordRequest,
): Promise<ResetPasswordResponse> => {
  const response = await axiosInstance.post<ResetPasswordResponse>(
    "/auth/forgot-password",
    data,
  );
  return response.data;
};
