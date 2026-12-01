import { Button, StyleSheet, Text, View } from "react-native";
import { IconButton, ProgressBar } from "react-native-paper";
import { shuffleDeck, deck } from "../logic/deck";

export default function Index() {
  let pos=0


  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <IconButton icon="arrow_back" size={24} onPress={() => alert("Pressed!")} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Question x out of y.</Text>
        <ProgressBar progress={pos/deck.length} style={styles.progressBar} />
      </View>
      <Button title="Next" onPress={() => pos++} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topBar: {
    flexDirection: "row",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  progressBar: {
    width: 240,
  },
  title: {
    fontWeight: "bold",
    fontSize: 20,
  },

});