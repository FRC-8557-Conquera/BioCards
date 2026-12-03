import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../theme";

type CardFaceProps = {
  children: ReactNode;
};

export function CardFace({ children }: CardFaceProps) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
});
