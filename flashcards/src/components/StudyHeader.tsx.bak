import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { colors, fonts } from "../theme";

type StudyHeaderProps = {
  deckTitle: string;
  cardNumber: number;
  totalCards: number;
};

export function StudyHeader({ deckTitle, cardNumber, totalCards }: StudyHeaderProps) {
  const progressPercent = `${(cardNumber / totalCards) * 100}%` as const;

  return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        <Pressable
          onPress={() => router.replace("/decks")}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back to decks"
          style={styles.backButton}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.deckTitle} numberOfLines={1}>
          {deckTitle}
        </Text>
        <Text style={styles.counter}>
          {cardNumber}/{totalCards}
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressPercent }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    gap: 16,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.subtleFill,
    alignItems: "center",
    justifyContent: "center",
  },
  deckTitle: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.textPrimary,
  },
  counter: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.textMuted,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.progressTrack,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.progressFill,
  },
});
