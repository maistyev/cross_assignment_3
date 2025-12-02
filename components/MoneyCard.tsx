import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type MoneyCardProps = {
  type: "income" | "expense";
  label: string;
  amount: string;
};

export default function MoneyCard({ type, label, amount }: MoneyCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.labelContainer}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: type === "income" ? "#dcfce7" : "#fee2e2" },
          ]}
        >
          <Ionicons
            name={type === "income" ? "arrow-up" : "arrow-down"}
            size={24}
            color={type === "income" ? "#2ecc71" : "#e74c3c"}
          />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text
        style={[
          styles.amount,
          { color: type === "income" ? "#2ecc71" : "#e74c3c" },
        ]}
      >
        {type === "income" ? "+" : "-"} ₴{amount}
      </Text>
      <Text style={styles.monthText}>This month</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#4B5563",
  },
  amount: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
    lineHeight: 30,
  },
  monthText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#9CA3AF",
  },
});
