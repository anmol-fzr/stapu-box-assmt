import { Button } from "@/components/nativewindui/Button";
import { Icon } from "@/components/nativewindui/Icon";
import { Link, useRouter } from "expo-router";
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { useUserStore } from "@/store/store";
import { useSendOtp } from "../hooks/mutations";
import { useColorScheme } from "@/lib/useColorScheme";

export function LoginScreen() {
  const { sendOtpAsync, isPending } = useSendOtp();
  const [mobile, setMobile] = useState("");
  const { isAuthenticated } = useUserStore();
  const { colors } = useColorScheme();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/onboarding/summary");
    }
  }, [isAuthenticated, router]);

  const isValidMobile = /^[0-9]{10}$/.test(mobile);

  const handleSendOtp = () => {
    if (isValidMobile) {
      sendOtpAsync({ mobile }).then(() => {
        router.navigate({ pathname: "/auth/verify-otp", params: { mobile } });
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <View className="flex-1 justify-center px-6">
        <Text className="text-[24px] font-semibold text-foreground text-center mb-8">
          Login to Your Account
        </Text>

        <View className="flex-row gap-3 mb-6">
          <View className="w-[85px] h-[52px] flex-row items-center justify-center rounded-xl bg-card border border-border">
            <Text className="text-foreground text-[17px] mr-1 font-medium">
              +91
            </Text>
            <Icon
              name="chevron.down"
              size={14}
              color={colors.grey ?? "#8E8E93"}
            />
          </View>

          <TextInput
            placeholder="9999999999"
            placeholderTextColor="#8E8E93"
            className="flex-1 h-[52px] rounded-xl bg-card border border-border px-4 text-foreground text-[17px]"
            value={mobile}
            onChangeText={setMobile}
            onEndEditing={handleSendOtp}
            keyboardType="number-pad"
            maxLength={10}
          />
        </View>

        <Button
          disabled={!isValidMobile || isPending}
          onPress={handleSendOtp}
          size="lg"
        >
          <Text>{isPending ? "Sending..." : "Send OTP"}</Text>
        </Button>

        <View className="mt-8 flex-row justify-center items-center">
          <Text className="text-muted-foreground text-[15px] font-medium">
            Don't have account?{" "}
          </Text>
          <Link href="/" asChild>
            <TouchableOpacity>
              <Text className="text-primary text-[15px] font-medium">
                Create Account
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
