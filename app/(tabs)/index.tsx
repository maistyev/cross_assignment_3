import BalanceCard from "@/components/BalanceCard";
import Header from "@/components/Header";
import MoneyCard from "@/components/MoneyCard";
import RecentTransactions from "@/components/RecentTransactions";
import { ScrollView, StyleSheet, View } from "react-native";

const transactionsData = [
  {
    id: "1",
    title: "Lunch",
    amount: "- 250 ₴",
    date: "Today, 2:30 PM",
    type: "expense",
    iconName: "fast-food",
  },
  {
    id: "2",
    title: "Gas Station",
    amount: "- 800 ₴",
    date: "Yesterday, 8:15 AM",
    type: "expense",
    iconName: "car",
  },
  {
    id: "3",
    title: "Salary",
    amount: "+ 15 000 ₴",
    date: "Jan 10, 9:00 AM",
    type: "income",
    iconName: "cash",
  },
] as const;

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Header
          userName="Yevhenii"
          date="November 15, 2025"
          avatarUrl="https://i.pravatar.cc/150"
        />
        <BalanceCard
          balance="15,000"
          isBalanceChangePositive={true}
          percentage="2.5"
        />
        <View
          style={{
            flexDirection: "row",
            gap: 16,
            paddingHorizontal: 20,
            marginBottom: 24,
          }}
        >
          <MoneyCard type="income" label="Income" amount="15,000" />
          <MoneyCard type="expense" label="Expense" amount="250" />
        </View>

        <RecentTransactions data={transactionsData} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: "#FFF",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  scrollContent: {
    gap: 10,
  },
});
