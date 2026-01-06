import { Button } from "@/components/nativewindui/Button";
import { Icon } from "@/components/nativewindui/Icon";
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

  if (!mobile) {
    router.back();
  }

  const { verifyOtpAsync, isPending: isVerifyPending, isError, error } = useVerifyOtp();
  const { resendOtpAsync, isPending: isResendPending } = useResendOtp();

  const handleVerify = async (currentOtp: string[]) => {
    const otpValue = currentOtp.join("");
    if (otpValue.length === 4 && mobile) {
      try {
        await verifyOtpAsync({ mobile, otp: otpValue });
        // Handle success navigation or state here
        // For now assuming success if no error thrown (depending on mutation config)
        // But usually verifyOtpAsync will return data.
        router.replace("/onboarding/details");
      } catch (e) {
        console.error("Verification failed", e);
      }
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;

    // Handle backspace
    if (text.length === 0) {
      setOtp(newOtp);
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    setOtp(newOtp);

    // Auto focus next input
    if (text.length === 1 && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit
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
        // Optionally show success toast/message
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
          <View className="flex-1">
            {/* Header */}
            <View className="flex-row items-center justify-between mt-2 mb-8 relative">
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 rounded-full bg-card items-center justify-center absolute z-10"
              >
                <Icon name="chevron.left" size={24} color={colors.foreground} />
              </TouchableOpacity>
              <View className="flex-1 items-center">
                <Text className="text-[17px] font-semibold text-foreground">
                  Phone Verification
                </Text>
              </View>
            </View>

            {/* Content */}
            <View className="mt-4 flex-1">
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
                    className={`w-[66px] h-[66px] rounded-xl bg-card border text-center text-[24px] font-medium text-foreground ${isError ? "border-destructive" : "border-border"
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

              {isError && (
                <Text className="text-destructive text-[15px] mt-2 mb-1">
                  {error?.message || "Wrong OTP Entered"}
                </Text>
              )}

              <TouchableOpacity
                onPress={handleResendOtp}
                className="mt-4"
                disabled={isPending}
              >
                <Text className={`text-[15px] font-medium ${isPending ? "text-muted-foreground" : "text-primary"}`}>
                  {isResendPending ? "Sending..." : "Resend OTP"}
                </Text>
              </TouchableOpacity>

              <View className="mt-8">
                <Button
                  onPress={() => handleVerify(otp)}
                  disabled={otp.some((d) => d === "") || isPending}
                  size="lg"
                >
                  <Text>{isPending ? "Verifying..." : "Verify"}</Text>
                </Button>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
