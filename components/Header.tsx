import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

type HeaderProps = {
  userName: string;
  date: string;
  avatarUrl: string;
};

export default function Header({ userName, date, avatarUrl }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.textGreeting}>Good morning, {userName}</Text>
        <Text style={styles.textDate}>{date}</Text>
      </View>

      <Image source={{ uri: avatarUrl }} style={styles.avatar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
    marginBottom: 24,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  textGreeting: {
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 28,
  },
  textDate: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});
