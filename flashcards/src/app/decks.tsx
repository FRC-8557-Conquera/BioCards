import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { decks } from "../logic/deck";
import { colors, fonts } from "../theme";

export default function Decks() {
  function openDeck(deckId: string) {
    router.replace({ pathname: "/", params: { deck: deckId, pos: 0 } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Bio<Text style={styles.titleAccent}>Cards</Text>
        </Text>
        <Text style={styles.subtitle}>Nesli tehlikedeki türleri tanı.</Text>
      </View>

      {decks.map((deck) => (
        <Pressable
          key={deck.id}
          onPress={() => openDeck(deck.id)}
          accessibilityRole="button"
          accessibilityLabel={deck.title}
          style={({ pressed }) => [styles.deckCard, pressed && styles.pressed]}
        >
          <Image source={deck.cover} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <LinearGradient
            colors={["transparent", colors.deckShade]}
            locations={[0.35, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.deckInfo}>
            <Text style={styles.deckTitle}>{deck.title}</Text>
            <View style={styles.goButton}>
              <MaterialCommunityIcons name="arrow-right" size={20} color={colors.primaryButtonText} />
            </View>
          </View>
        </Pressable>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 22,
    paddingBottom: 18,
  },
  header: {
    paddingTop: 14,
    paddingBottom: 20,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 32,
    color: colors.textPrimary,
  },
  titleAccent: {
    color: colors.primary,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  deckCard: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 12,
    backgroundColor: colors.subtleFill,
  },
  pressed: {
    opacity: 0.85,
  },
  deckInfo: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 16,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  deckTitle: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.primaryButtonText,
  },
  goButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
