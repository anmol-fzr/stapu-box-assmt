import { Icon } from "@/components/nativewindui/Icon";
import { useRouter } from "expo-router";
import * as React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useColorScheme } from "@/lib/useColorScheme";
import { SafeAreaView } from "react-native-safe-area-context";

interface HeaderProps {
  title: string;
  hideBack?: boolean;
}

export function Header(props: HeaderProps) {
  const { title, hideBack = false } = props;

  const router = useRouter();
  const { colors } = useColorScheme();

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      className="bg-background px-4 pt-2"
    >
      <View className="flex-row items-center justify-between mt-2 mb-8 relative">
        {!hideBack && (
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-card items-center justify-center absolute z-10"
          >
            <Icon name="chevron.left" size={24} color={colors.foreground} />
          </TouchableOpacity>
        )}
        <View className="flex-1 items-center">
          <Text className="text-[17px] font-semibold text-foreground">
            {title}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
