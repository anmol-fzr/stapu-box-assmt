import { Button } from "@/components/nativewindui/Button";
import { Icon } from "@/components/nativewindui/Icon";
import { useColorScheme } from "@/lib/useColorScheme";
import { useUserStore } from "@/store/store";
import { useRouter } from "expo-router";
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

export function FeedbackScreen() {
    const router = useRouter();
    const { colors } = useColorScheme();
    const { feedback, setUserDetails } = useUserStore();
    const maxLength = 1000;

    const isValid = feedback.trim().length > 0;

    const handleSubmit = () => {
        if (isValid) {
            console.log("Feedback submitted:", feedback);
            // Finish onboarding or navigate home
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
                                    Share Your Feedback
                                </Text>
                            </View>
                        </View>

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
                            <Button
                                onPress={handleSubmit}
                                disabled={!isValid}
                                size="lg"
                            >
                                <Text>Submit</Text>
                            </Button>
                        </View>

                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
