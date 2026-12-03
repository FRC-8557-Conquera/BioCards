import { Pressable, StyleSheet, Text } from "react-native";
import { colors, fonts } from "../theme";

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled = false }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.button, styles.primaryButton, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Text style={styles.primaryLabel}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress, disabled = false }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.button, styles.secondaryButton, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Text style={styles.secondaryLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexGrow: 1,
    flexBasis: 0,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: colors.primaryButton,
  },
  primaryLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 17,
    color: colors.primaryButtonText,
  },
  secondaryButton: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.textPrimary,
  },
  secondaryLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 17,
    color: colors.textPrimary,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.3,
  },
});
