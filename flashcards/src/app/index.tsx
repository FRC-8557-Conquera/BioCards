import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { clampPosition, findDeck } from "../logic/deck";
import { StudyHeader } from "../components/StudyHeader";
import { CardFace } from "../components/CardFace";
import { PrimaryButton } from "../components/Buttons";
import { colors, fonts } from "../theme";

export default function Index() {
  const params = useLocalSearchParams<{ deck?: string; pos?: string }>();
  const deck = findDeck(params.deck);

  if (!deck) {
    return <Redirect href="/decks" />;
  }

  const deckId = deck.id;
  const pos = clampPosition(Number(params.pos ?? "0"), deck.cards.length);
  const currentCard = deck.cards[pos];

  function showAnswer() {
    router.replace({ pathname: "/back", params: { deck: deckId, pos: pos } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StudyHeader deckTitle={deck.title} cardNumber={pos + 1} totalCards={deck.cards.length} />

      <View style={styles.cardArea}>
        <CardFace>
          {currentCard.front.image && (
            <Image source={currentCard.front.image} style={styles.cardImage} />
          )}
          <Text style={styles.question}>{currentCard.front.question}</Text>
        </CardFace>
      </View>

      <View style={styles.footer}>
        <PrimaryButton label="Cevabı göster" onPress={showAnswer} />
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
  cardImage: {
    width: 200,
    height: 200,
    borderRadius: 18,
  },
  question: {
    fontFamily: fonts.semiBold,
    fontSize: 24,
    lineHeight: 34,
    color: colors.textPrimary,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
});
