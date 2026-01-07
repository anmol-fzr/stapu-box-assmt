import { Header } from "@/components/header";
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="details"
        options={{
          header: () => <Header title="Enter your details" />,
        }}
      />
      <Stack.Screen
        name="preferences"
        options={{
          header: () => <Header title="Enter your details" />,
        }}
      />
      <Stack.Screen
        name="summary"
        options={{
          header: () => <Header title="Your details" hideBack />,
        }}
      />
    </Stack>
  );
}
