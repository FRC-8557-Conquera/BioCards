import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { decks } from "../logic/deck";
import { PrimaryButton } from "../components/Buttons";
import { colors } from "../theme";

export default function Decks() {
  function openDeck(deckId: string) {
    router.replace({ pathname: "/", params: { deck: deckId, pos: 0 } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      {decks.map((deck) => (
        <View key={deck.id} style={styles.buttonRow}>
          <PrimaryButton label={deck.title} onPress={() => openDeck(deck.id)} />
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  buttonRow: {
    flexDirection: "row",
  },
});