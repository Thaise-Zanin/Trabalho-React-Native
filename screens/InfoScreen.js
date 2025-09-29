import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function InfoScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Informações do Grupo</Text>

        <View style={styles.memberContainer}>
          <Text style={styles.memberName}>Alice Bohnen Segatto</Text>
          <Text style={styles.memberRA}>RA: 1136046</Text>
        </View>

        <View style={styles.memberContainer}>
          <Text style={styles.memberName}>Aline Hoffmann Passamani</Text>
          <Text style={styles.memberRA}>RA: 1136614</Text>
        </View>

        <View style={styles.memberContainer}>
          <Text style={styles.memberName}>Ana Luisa Silva do Amaral</Text>
          <Text style={styles.memberRA}>RA: 1136385</Text>
        </View>

        <View style={styles.memberContainer}>
          <Text style={styles.memberName}>Thaise Chaves Zanin</Text>
          <Text style={styles.memberRA}>RA: 1136629</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4e6f7",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#9b59b6",
    textAlign: "center",
    marginBottom: 30,
    shadowColor: "#563863",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  memberContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#563863",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  memberName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  memberRA: {
    fontSize: 16,
    color: "#9b59b6",
    fontWeight: "600",
  },
  footer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#9b59b6",
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#563863",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  footerText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
});
