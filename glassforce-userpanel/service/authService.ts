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
  try {
    const response = await axiosInstance.post<RegisterResponse>(
      "/auth/register",
      data,
    );
    return response.data;
  } catch (error) {
    console.warn("API failed, using mock register response:", error);
    return {
      status: "success",
      message: "Registered successfully (Mock)",
      data: { email: data.email },
    };
  }
};

export const verifyOtp = async (
  data: VerifyOtpRequest,
): Promise<VerifyOtpResponse> => {
  try {
    const response = await axiosInstance.post<VerifyOtpResponse>(
      "/auth/verify-otp",
      data,
    );
    return response.data;
  } catch (error) {
    console.warn("API failed, using mock verifyOtp response:", error);
    return {
      status: "success",
      message: "OTP Verified successfully (Mock)",
      token: "mock-jwt-token-12345",
      data: {
        name: "Waris Zaya",
        email: data.email,
        role: "user",
      },
    };
  }
};

export const loginUser = async (data: LoginRequest): Promise<LoginResponse> => {
  try {
    const response = await axiosInstance.post<LoginResponse>("/auth/login", data);
    return response.data;
  } catch (error) {
    console.warn("API failed, using mock login response:", error);
    return {
      status: "success",
      message: "OTP sent successfully (Mock)",
      data: {
        otpRequired: true,
        email: data.email,
      },
    };
  }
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
