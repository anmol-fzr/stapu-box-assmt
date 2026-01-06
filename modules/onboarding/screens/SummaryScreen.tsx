import { Button } from "@/components/nativewindui/Button";
import { useUserStore } from "@/store/store";
import { useRouter } from "expo-router";
import * as React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LabelValue = ({ label, value }: { label: string; value: string }) => (
    <View className="mb-6">
        <Text className="text-[15px] font-medium text-foreground opacity-90 mb-1">
            {label}
        </Text>
        <Text className="text-[17px] text-foreground opacity-80 leading-6">
            {value}
        </Text>
    </View>
);

export function SummaryScreen() {
    const {
        name,
        addressLine1,
        addressLine2,
        pinCode,
        playingStatus,
        favoriteSport,
        feedback,
    } = useUserStore();

    const fullAddress = [addressLine1, addressLine2].filter(Boolean).join(", ");

    // Format playing status for display (capitalized or mapped from value)
    const formattedPlayingStatus = playingStatus === 'playground' ? 'Looking for playground' :
        playingStatus === 'player' ? 'Looking for player' : playingStatus;

    // Format sport (capitalize first letter)
    const formattedSport = favoriteSport.charAt(0).toUpperCase() + favoriteSport.slice(1);

    const { reset } = useUserStore();
    const router = useRouter();

    const handleLogout = () => {
        // Clear store
        reset();
        // Navigate to login
        router.dismissAll();
        router.replace("/");
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-6">
                <Text className="text-[17px] font-semibold text-foreground text-center mb-10">
                    Your details
                </Text>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <LabelValue label="Name" value={name} />
                    <LabelValue label="Address" value={fullAddress} />
                    <LabelValue label="Pin Code" value={pinCode} />
                    <LabelValue label="Playing Status" value={formattedPlayingStatus} />
                    <LabelValue label="Sport you like" value={formattedSport} />
                    <LabelValue label="Feedback" value={feedback} />
                </ScrollView>

                <View className="py-4">
                    <Button
                        variant="destructive"
                        onPress={handleLogout}
                        size="lg"
                    >
                        <Text>Logout</Text>
                    </Button>
                </View>
            </View>
        </SafeAreaView>
    );
}
