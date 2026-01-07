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
import { SafeAreaView } from "react-native-safe-area-context";
import { useVerifyOtp, useResendOtp } from "../hooks/mutations";

export function VerifyScreen() {
  const router = useRouter();
  const { colors } = useColorScheme();
  const { mobile } = useLocalSearchParams<{ mobile: string }>();
  const [otp, setOtp] = React.useState(["", "", "", ""]);
  const inputRefs = React.useRef<(TextInput | null)[]>([]);

  const { verifyOtpAsync, isVerifyPending, isVerifyError, verifyError } =
    useVerifyOtp();
  const { resendOtpAsync, isResendPending } = useResendOtp();

  if (!mobile) {
    router.back();
  }

  const handleVerify = async (currentOtp: string[]) => {
    const otpValue = currentOtp.join("");
    if (otpValue.length === 4 && mobile) {
      try {
        await verifyOtpAsync({ mobile, otp: otpValue });
        router.replace("/onboarding/details");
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
        setOtp(["", "", "", ""]);
        inputRefs.current[0]?.focus();
      } catch (e) {
        console.error("Resend failed", e);
      }
    }
  };

  const isPending = isVerifyPending || isResendPending;

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-6"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1 pt-24">
            <View className="mt-4">
              <Text className="text-[20px] font-medium text-foreground mb-8">
                Enter 4 digit OTP sent to your phone number
              </Text>

              <View className="flex-row gap-4 mb-2">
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
                  />
                ))}
              </View>

              {isVerifyError && (
                <Text className="text-destructive text-[15px] mt-2 mb-1">
                  {verifyError?.message || "Wrong OTP Entered"}
                </Text>
              )}

              <TouchableOpacity
                onPress={handleResendOtp}
                className="mt-4"
                disabled={isPending}
              >
                <Text
                  className={`text-[15px] font-medium ${isPending ? "text-muted-foreground" : "text-primary"}`}
                >
                  {isResendPending ? "Sending..." : "Resend OTP"}
                </Text>
              </TouchableOpacity>

              <View className="mt-8">
                <Button
                  onPress={() => handleVerify(otp)}
                  disabled={otp.some((d) => d === "") || isPending}
                  size="lg"
                >
                  <Text>{isVerifyPending ? "Verifying..." : "Verify"}</Text>
                </Button>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
