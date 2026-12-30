import React, { ReactNode } from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  Pressable,
  View,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "@/theme";
export function Txt({
  children,
  big = false,
}: {
  children: ReactNode;
  big?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Text
      style={{
        color: colors.text,
        fontSize: big ? 26 : 16,
        fontWeight: big ? "700" : "400",
      }}
    >
      {children}
    </Text>
  );
}
export function Button({
  label,
  onPress,
  secondary = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  const { colors, dark } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        padding: 13,
        borderRadius: 12,
        backgroundColor: secondary ? colors.surface : colors.primary,
        borderWidth: 1,
        borderColor: colors.border,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text
        style={{
          color: secondary ? colors.text : dark ? "#102418" : "white",
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function Input(props: TextInputProps) {
  const { colors } = useTheme();
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      {...props}
      style={[
        {
          backgroundColor: colors.surface,
          color: colors.text,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 12,
          padding: 12,
          minHeight: 48,
        },
        props.style,
      ]}
    />
  );
}
export function Badge({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        alignSelf: "flex-start",
        padding: 7,
        borderRadius: 9,
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
      }}
    >
      <Text style={{ color: colors.primary, fontWeight: "600" }}>{label}</Text>
    </View>
  );
}
export function Busy() {
  return <ActivityIndicator size="large" />;
}
