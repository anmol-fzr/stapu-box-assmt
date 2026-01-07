import { Button } from "@/components/nativewindui/Button";
import { useColorScheme } from "@/lib/useColorScheme";
import { useUserStore } from "@/store/store";
import { Picker, PickerItem } from "@/components/nativewindui/Picker";
import { useRouter } from "expo-router";
import * as React from "react";
import { Text, View } from "react-native";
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
        <View className="gap-6">
          <View className="gap-2">
            <Text className="text-[15px] font-medium text-foreground">
              Playing Status
            </Text>
            <Picker
              selectedValue={playingStatus}
              onValueChange={(itemValue) =>
                setUserDetails({ playingStatus: itemValue })
              }
              dropdownIconColor={colors.foreground}
              className="h-[52px] justify-center rounded-xl bg-card border border-border px-0"
            >
              <PickerItem
                label="Select Playing Status"
                value=""
                color="#8E8E93"
                enabled={false}
              />
              {PLAYING_STATUS_OPTIONS.map((opt) => (
                <PickerItem
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                  color={colors.foreground}
                />
              ))}
            </Picker>
          </View>

          <View className="gap-2">
            <Text className="text-[15px] font-medium text-foreground">
              Sport you like<Text className="text-primary">*</Text>
            </Text>
            <Picker
              selectedValue={favoriteSport}
              onValueChange={(itemValue) =>
                setUserDetails({ favoriteSport: itemValue })
              }
              dropdownIconColor={colors.foreground}
              className="h-[52px] justify-center rounded-xl bg-card border border-border px-0"
            >
              <PickerItem
                label="Select Sport"
                value=""
                color="#8E8E93"
                enabled={false}
              />
              {SPORT_OPTIONS.map((opt) => (
                <PickerItem
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                  color={colors.foreground}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View className="flex-1 justify-end mb-4">
          <Button onPress={handleNext} disabled={!isValid} size="lg">
            <Text>Next</Text>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
