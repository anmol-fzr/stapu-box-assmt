import { useMutation } from "@tanstack/react-query";
import { AUTH } from "../api";
import { useUserStore } from "@/store/store";

export const useSendOtp = () => {
  const { mutate, mutateAsync, ...rest } = useMutation({
    mutationFn: AUTH.SEND_OTP,
  });

  return { sendOtp: mutate, sendOtpAsync: mutateAsync, ...rest };
};

export const useVerifyOtp = () => {
  const { setToken } = useUserStore();
  const { mutate, mutateAsync, ...rest } = useMutation({
    mutationFn: AUTH.VERIFY_OTP,
    onSuccess: (data) => {
      // Assuming data.data[0].token is the path, adjust based on actual API response structure
      // IResVerifyOtp is IResData<{token: string...}[]>
      const token = data.data?.[0]?.token;
      if (token) {
        setToken(token);
      }
    }
  });

  return { verifyOtp: mutate, verifyOtpAsync: mutateAsync, ...rest };
};

export const useResendOtp = () => {
  const { mutate, mutateAsync, ...rest } = useMutation({
    mutationFn: AUTH.RESEND_OTP,
  });

  return { resendOtp: mutate, resendOtpAsync: mutateAsync, ...rest };
};
