import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type BalanceCardProps = {
  balance: string;
  isBalanceChangePositive: boolean;
  percentage: string;
};

export default function BalanceCard({
  balance,
  isBalanceChangePositive,
  percentage,
}: BalanceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.decorativeCircle} />
      <Text style={styles.title}>Total Balance</Text>
      <Text style={styles.balance}>₴{balance}</Text>
      <View style={styles.trendRow}>
        <Ionicons
          name={isBalanceChangePositive ? "arrow-up" : "arrow-down"}
          size={20}
          color="white"
        />
        <Text style={styles.trendText}>
          {isBalanceChangePositive ? "+" : "-"} {percentage}% from last month
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2F69FE",
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 24,
    borderRadius: 24,
    alignItems: "flex-start",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  decorativeCircle: {
    position: "absolute",
    top: -30,
    right: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
    color: "white",
  },
  balance: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 12,
    color: "white",
    lineHeight: 36,
  },
  trendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1.5,
  },
  trendText: {
    fontSize: 12,
    fontWeight: "500",
    color: "white",
  },
});
