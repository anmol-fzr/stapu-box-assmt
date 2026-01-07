import { Header } from "@/components/header";
import { Stack } from "expo-router";

export default function FeedBackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ header: () => <Header title="Share Your Feedback" /> }}
      />
    </Stack>
  );
}
