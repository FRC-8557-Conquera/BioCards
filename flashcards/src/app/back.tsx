import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { clampPosition, findDeck } from "../logic/deck";
import { StudyHeader } from "../components/StudyHeader";
import { CardFace } from "../components/CardFace";
import { PrimaryButton, SecondaryButton } from "../components/Buttons";
import { colors, fonts } from "../theme";

export default function Back() {
  const params = useLocalSearchParams<{ deck?: string; pos?: string }>();
  const deck = findDeck(params.deck);

  if (!deck) {
    return <Redirect href="/decks" />;
  }

  const deckId = deck.id;
  const pos = clampPosition(Number(params.pos ?? "0"), deck.cards.length);
  const currentCard = deck.cards[pos];
  const isFirstCard = pos === 0;
  const isLastCard = pos === deck.cards.length - 1;

  function goToPreviousCard() {
    router.replace({ pathname: "/", params: { deck: deckId, pos: pos - 1 } });
  }

  function goToNextCard() {
    if (isLastCard) {
      router.replace("/decks");
      return;
    }
    router.replace({ pathname: "/", params: { deck: deckId, pos: pos + 1 } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StudyHeader deckTitle={deck.title} cardNumber={pos + 1} totalCards={deck.cards.length} />

      <View style={styles.cardArea}>
        <CardFace>
          <View>
            {currentCard.name && <Text style={styles.speciesName}>{currentCard.name}</Text>}
            <Text style={styles.answer}>{currentCard.back}</Text>
          </View>
        </CardFace>
      </View>

      <View style={styles.footer}>
        <SecondaryButton label="Önceki" onPress={goToPreviousCard} disabled={isFirstCard} />
        <PrimaryButton label={isLastCard ? "Bitir" : "Sonraki"} onPress={goToNextCard} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cardArea: {
    flex: 1,
    padding: 24,
  },
  speciesName: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.primary,
    marginBottom: 6,
  },
  answer: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 25,
    color: colors.textPrimary,
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
});
