import { Button } from "@/components/nativewindui/Button";

import { useColorScheme } from "@/lib/useColorScheme";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { ActivityIndicator } from "@/components/nativewindui/ActivityIndicator";
import { useVerifyOtp, useResendOtp } from "../hooks/mutations";

export function VerifyScreen() {
  const router = useRouter();
  const { colors } = useColorScheme();
  const { mobile } = useLocalSearchParams<{ mobile: string }>();
  const [otp, setOtp] = React.useState(["", "", "", ""]);
  const inputRefs = React.useRef<(TextInput | null)[]>([]);
  const [timer, setTimer] = React.useState(60);

  const { verifyOtpAsync, isVerifyPending, isVerifyError, verifyError } =
    useVerifyOtp();
  const { resendOtpAsync, isResendPending } = useResendOtp();

  // if (!mobile) {
  //   router.back();
  // }

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = async (currentOtp: string[]) => {
    const otpValue = currentOtp.join("");
    if (otpValue.length === 4 && mobile) {
      try {
        await verifyOtpAsync({ mobile, otp: otpValue });
        debugger;

        router.navigate("/onboarding/summary");
      } catch (e) {
        console.error("Verification failed", e);
      }
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;

    if (text.length === 0) {
      setOtp(newOtp);
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    setOtp(newOtp);

    if (text.length === 1 && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (index === 3 && text.length === 1) {
      Keyboard.dismiss();
      handleVerify(newOtp);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOtp = async () => {
    if (mobile) {
      try {
        await resendOtpAsync({ mobile });
        console.log("OTP Resent");
        setTimer(60);
        setOtp(["", "", "", ""]);
        inputRefs.current[0]?.focus();
      } catch (e) {
        console.error("Resend failed", e);
      }
    }
  };

  const isPending = isVerifyPending || isResendPending;

  return (
    <View className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-6"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <View className="mt-8">
              <Text className="text-[20px] font-medium text-foreground mb-12">
                Enter 4 digit OTP sent to your phone number
              </Text>

              <View className="flex-row gap-4 mb-4">
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      inputRefs.current[index] = ref;
                    }}
                    className={`w-[66px] h-[66px] rounded-xl bg-card border text-center text-[24px] font-medium text-foreground ${
                      isVerifyError ? "border-destructive" : "border-border"
                    }`}
                    selectionColor={colors.primary}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(text) => handleOtpChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    editable={!isPending}
                    autoFocus={index === 0}
                  />
                ))}
              </View>

              {isVerifyError && (
                <Text className="text-destructive text-[15px] mt-2 mb-1">
                  {verifyError?.message || "Wrong OTP Entered"}
                </Text>
              )}

              <View className="flex-row items-center mt-2">
                {timer > 0 ? (
                  <Text className="text-muted-foreground text-[15px]">
                    Resend in {timer}s
                  </Text>
                ) : (
                  <TouchableOpacity
                    onPress={handleResendOtp}
                    disabled={isPending}
                    className="flex-row items-center gap-2"
                  >
                    {isResendPending && <ActivityIndicator size="small" />}
                    <Text
                      className={`text-[15px] font-medium ${isPending ? "text-muted-foreground" : "text-primary"}`}
                    >
                      {isResendPending ? "Sending..." : "Resend OTP"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <View className="mt-8">
                <Button
                  onPress={() => handleVerify(otp)}
                  disabled={otp.some((d) => d === "") || isPending}
                  size="lg"
                >
                  {isVerifyPending ? (
                    <View className="flex-row items-center gap-2">
                      <ActivityIndicator color="white" />
                      <Text className="text-white font-medium">
                        Verifying...
                      </Text>
                    </View>
                  ) : (
                    <Text>Verify</Text>
                  )}
                </Button>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}
