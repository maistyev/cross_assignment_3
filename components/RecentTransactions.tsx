import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TransactionRow from "./TransactionRow";

type Transaction = {
  id: string;
  title: string;
  date: string;
  amount: string;
  type: "income" | "expense";
  iconName: any;
};

type RecentTransactionsProps = {
  data: readonly Transaction[];
};

export default function RecentTransactions({ data }: RecentTransactionsProps) {
  return (
    <View style={styles.card}>
      {/* --- Заголовок секції (всередині картки) --- */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recent Transactions</Text>
        <TouchableOpacity>
          <Text style={styles.headerAction}>See all</Text>
        </TouchableOpacity>
      </View>

      {/* --- Список транзакцій --- */}
      <View>
        {data.map((item, index) => (
          <TransactionRow
            key={item.id}
            {...item}
            isLastItem={index === data.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  headerAction: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2F69FE",
  },
});
