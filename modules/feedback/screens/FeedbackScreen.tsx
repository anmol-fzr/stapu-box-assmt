import { Button } from "@/components/nativewindui/Button";
import { useUserStore } from "@/store/store";
import { useRouter } from "expo-router";
import * as React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { toast } from "sonner-native";

export function FeedbackScreen() {
  const router = useRouter();
  const { feedback, setUserDetails } = useUserStore();
  const maxLength = 1000;

  const isValid = feedback.trim().length > 0;

  const handleSubmit = () => {
    if (isValid) {
      console.log("Feedback submitted:", feedback);
      toast.success("Feedback submitted!");
      router.navigate("/onboarding/summary");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 px-6"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <View className="flex-1 mt-4">
              <Text className="text-[15px] font-medium text-foreground mb-2">
                Feedback
              </Text>
              <View className="relative">
                <TextInput
                  className="h-[200px] rounded-xl bg-card border border-border px-4 py-4 text-foreground text-[15px] text-top"
                  placeholder="Write your suggestion"
                  placeholderTextColor="#8E8E93"
                  value={feedback}
                  onChangeText={(text) => setUserDetails({ feedback: text })}
                  multiline
                  textAlignVertical="top"
                  maxLength={maxLength}
                />
                <Text className="text-[12px] font-semibold text-right mt-2 text-foreground">
                  {feedback.length}/{maxLength}
                </Text>
              </View>
            </View>

            <View className="justify-end mb-4">
              <Button onPress={handleSubmit} disabled={!isValid} size="lg">
                <Text>Submit</Text>
              </Button>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
