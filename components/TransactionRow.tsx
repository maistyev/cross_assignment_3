import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type TransactionRowProps = {
  id: string; // Додав ID, щоб знати, чи це останній елемент
  title: string;
  date: string;
  amount: string;
  type: "income" | "expense";
  iconName: keyof typeof Ionicons.glyphMap;
  isLastItem?: boolean; // Новий пропс: чи малювати лінію знизу?
};

export default function TransactionRow({
  title,
  date,
  amount,
  type,
  iconName,
  isLastItem,
}: TransactionRowProps) {
  return (
    <View
      style={[
        styles.row,
        !isLastItem && styles.borderBottom, // Малюємо лінію, якщо це НЕ останній
      ]}
    >
      {/* Іконка */}
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={24} color="black" />
      </View>

      {/* Інформація */}
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      {/* Сума */}
      <Text
        style={[
          styles.amount,
          { color: type === "expense" ? "#e74c3c" : "#2ecc71" },
        ]}
      >
        {amount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16, // Відступи зверху і знизу всередині рядка
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6", // Дуже світлий сірий для роздільника
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F3F4F6", // Світлий фон для іконки (як в дизайні)
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  amount: {
    fontSize: 16,
    fontWeight: "700",
  },
});
