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

export function DetailsScreen() {
    const router = useRouter();
    const { name, addressLine1, addressLine2, pinCode, setUserDetails } = useUserStore();

    const isValid = name.trim().length > 0 && addressLine1.trim().length > 0 && pinCode.trim().length > 0;

    const handleNext = () => {
        if (isValid) {
            // Data is already in store
            console.log("Details submitted:", { name, addressLine1, addressLine2, pinCode });
            // Navigate to next screen or finish
            router.navigate("/onboarding/preferences");
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1 px-6"
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View className="flex-1 pt-6">
                        <Text className="text-[24px] font-semibold text-foreground text-center mb-10">
                            Enter your details
                        </Text>

                        <View className="gap-6">
                            {/* Name */}
                            <View className="gap-2">
                                <Text className="text-[15px] font-medium text-foreground">
                                    Name<Text className="text-primary">*</Text>
                                </Text>
                                <TextInput
                                    className="h-[52px] rounded-xl bg-card border border-border px-4 text-foreground text-[17px]"
                                    placeholder="Enter your name"
                                    placeholderTextColor="#8E8E93"
                                    value={name}
                                    onChangeText={(text) => setUserDetails({ name: text })}
                                />
                            </View>

                            {/* Address */}
                            <View className="gap-2">
                                <Text className="text-[15px] font-medium text-foreground">
                                    Address<Text className="text-primary">*</Text>
                                </Text>
                                <TextInput
                                    className="h-[52px] rounded-xl bg-card border border-border px-4 text-foreground text-[17px] mb-1"
                                    placeholder="Address Line 1"
                                    placeholderTextColor="#8E8E93"
                                    value={addressLine1}
                                    onChangeText={(text) => setUserDetails({ addressLine1: text })}
                                />
                                <TextInput
                                    className="h-[52px] rounded-xl bg-card border border-border px-4 text-foreground text-[17px]"
                                    placeholder="Address Line 2 (Optional)"
                                    placeholderTextColor="#8E8E93"
                                    value={addressLine2}
                                    onChangeText={(text) => setUserDetails({ addressLine2: text })}
                                />
                            </View>

                            {/* Pin Code */}
                            <View className="gap-2">
                                <Text className="text-[15px] font-medium text-foreground">
                                    Pin Code<Text className="text-primary">*</Text>
                                </Text>
                                <TextInput
                                    className="h-[52px] rounded-xl bg-card border border-border px-4 text-foreground text-[17px]"
                                    placeholder="110001"
                                    placeholderTextColor="#8E8E93"
                                    value={pinCode}
                                    onChangeText={(text) => setUserDetails({ pinCode: text })}
                                    keyboardType="number-pad"
                                    maxLength={6}
                                />
                            </View>
                        </View>

                        <View className="flex-1 justify-end mb-4">
                            <Button
                                onPress={handleNext}
                                disabled={!isValid}
                                size="lg"
                            >
                                <Text>Next</Text>
                            </Button>
                        </View>

                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
