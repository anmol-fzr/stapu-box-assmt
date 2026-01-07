import { useMutation } from "@tanstack/react-query";
import { AUTH } from "../api";
import { useUserStore } from "@/store/store";
import { useId } from "react";
import { toast } from "sonner-native";

export const useSendOtp = () => {
  const id = useId();

  const { mutate, mutateAsync, ...rest } = useMutation({
    mutationFn: AUTH.SEND_OTP,
    onMutate() {
      toast.loading("Sending OTP ...", { id });
    },
    onSuccess(data) {
      const message = data?.data?.[0]?.message ?? "OTP Sent Successfully";
      toast.success(message, { id });
    },
    onError(data) {
      const message = data?.message ?? "Unable to Send OTP";
      toast.error(message, { id });
    },
  });

  return { sendOtp: mutate, sendOtpAsync: mutateAsync, ...rest };
};

export const useVerifyOtp = () => {
  const { setToken } = useUserStore();
  const id = useId();

  const { mutate, mutateAsync, isPending, isError, error, ...rest } =
    useMutation({
      mutationFn: AUTH.VERIFY_OTP,
      onMutate() {
        toast.loading("Verifying OTP ...", { id });
      },
      onSuccess(data) {
        const message = data?.data?.[0]?.message ?? "OTP Verified Successfully";

        const token = data?.data?.[0]?.token;
        if (token) {
          setToken(token);
        }
        toast.success(message, { id });
      },
      onError(error) {
        console.log(error);

        const message = error?.message ?? "Unable to Verify OTP";
        toast.error(message, { id });
      },
    });

  return {
    verifyOtp: mutate,
    verifyOtpAsync: mutateAsync,
    isVerifyPending: isPending,
    isVerifyError: isError,
    verifyError: error,
    ...rest,
  };
};

export const useResendOtp = () => {
  const id = useId();

  const { mutate, mutateAsync, isPending, ...rest } = useMutation({
    mutationFn: AUTH.RESEND_OTP,
    onMutate() {
      toast.loading("Sending OTP ...", { id });
    },
    onSuccess(data) {
      const message = data?.data?.[0]?.message ?? "OTP Sent Successfully";
      toast.success(message, { id });
    },
    onError(data) {
      const message = data?.message ?? "Unable to Send OTP";
      toast.error(message, { id });
    },
  });

  return {
    resendOtp: mutate,
    resendOtpAsync: mutateAsync,
    isResendPending: isPending,
    ...rest,
  };
};
