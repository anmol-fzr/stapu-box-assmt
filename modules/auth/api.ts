import { axiosInstance, IResData } from "@/api/axios";

const { get, post } = axiosInstance;

interface IReqLogin {
  mobile: string;
}

type IResLogin = IResData<
  {
    message: string;
    expirySeconds: any;
    sessionId: number;
    mobile: string;
    otpSent: boolean;
    expiryTime: string;
    retryCount: number;
    new_profile: any;
  }[]
>;

interface IReqVerifyOtp extends IReqLogin {
  otp: string;
}

type IResVerifyOtp = IResData<
  {
    token: string;
    new_profile: boolean;
    mobile: string;
    message: string;
    sessionId: number;
    verified: boolean;
    pid: number;
    userType: string;
  }[]
>;

export const AUTH = {
  SEND_OTP: (payload: IReqLogin) =>
    post<unknown, IResLogin, IReqLogin>("/sendOtp", payload),
  RESEND_OTP: (params: IReqLogin) =>
    post<unknown, IResLogin, IReqLogin>("/resendOtp", undefined, { params }),
  VERIFY_OTP: (params: IReqVerifyOtp) =>
    post<unknown, IResVerifyOtp, IReqVerifyOtp>("/verifyOtp", undefined, {
      params,
    }),
} as const;
