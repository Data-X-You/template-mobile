import { StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Data X You</Text>
        <Text style={styles.subtitle}>Mobile app template · Expo 55 · React Native</Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F6F0",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#6a9756",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#2C2C2C",
    opacity: 0.6,
    textAlign: "center",
  },
})
