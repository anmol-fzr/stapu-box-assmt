import { Button } from "@/components/nativewindui/Button";
import { Icon } from "@/components/nativewindui/Icon";
import { useColorScheme } from "@/lib/useColorScheme";
import { useUserStore } from "@/store/store";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import * as React from "react";
import {
    Platform,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PLAYING_STATUS_OPTIONS = [
    { label: "Looking for Playground", value: "playground" },
    { label: "Looking for Player", value: "player" },
];

const SPORT_OPTIONS = [
    { label: "Archery", value: "archery" },
    { label: "Badminton", value: "badminton" },
    { label: "Basketball", value: "basketball" },
    { label: "Boxing", value: "boxing" },
    { label: "Cricket", value: "cricket" },
];

export function PreferencesScreen() {
    const router = useRouter();
    const { colors } = useColorScheme();
    const { playingStatus, favoriteSport, setUserDetails } = useUserStore();

    const isValid = playingStatus.length > 0 && favoriteSport.length > 0;

    const handleNext = () => {
        if (isValid) {
            console.log("Preferences submitted:", { playingStatus, favoriteSport });
            // Navigate to next screen or finish
            router.navigate("/feedback");
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-6">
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
                            Enter your details
                        </Text>
                    </View>
                </View>

                <View className="gap-6">
                    {/* Playing Status */}
                    <View className="gap-2">
                        <Text className="text-[15px] font-medium text-foreground">
                            Playing Status
                        </Text>
                        <View className="h-[52px] justify-center rounded-xl bg-card border border-border px-0">
                            <Picker
                                selectedValue={playingStatus}
                                onValueChange={(itemValue) => setUserDetails({ playingStatus: itemValue })}
                                style={{ color: colors.foreground }}
                                dropdownIconColor={colors.foreground}
                            >
                                <Picker.Item label="Select Playing Status" value="" color="#8E8E93" enabled={false} />
                                {PLAYING_STATUS_OPTIONS.map((opt) => (
                                    <Picker.Item key={opt.value} label={opt.label} value={opt.value} color={colors.foreground} />
                                ))}
                            </Picker>
                        </View>
                    </View>

                    {/* Sport */}
                    <View className="gap-2">
                        <Text className="text-[15px] font-medium text-foreground">
                            Sport you like<Text className="text-primary">*</Text>
                        </Text>
                        <View className="h-[52px] justify-center rounded-xl bg-card border border-border px-0">
                            <Picker
                                selectedValue={favoriteSport}
                                onValueChange={(itemValue) => setUserDetails({ favoriteSport: itemValue })}
                                style={{ color: colors.foreground }}
                                dropdownIconColor={colors.foreground}
                            >
                                <Picker.Item label="Select Sport" value="" color="#8E8E93" enabled={false} />
                                {SPORT_OPTIONS.map((opt) => (
                                    <Picker.Item key={opt.value} label={opt.label} value={opt.value} color={colors.foreground} />
                                ))}
                            </Picker>
                        </View>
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
        </SafeAreaView>
    );
}
