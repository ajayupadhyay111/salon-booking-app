import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useQuery } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../convex/_generated/api";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import SummaryCard from "../components/SummaryCard";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getCurrentYearMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function ReportsScreen() {
  const { colors } = useTheme();
  const [yearMonth, setYearMonth] = useState(getCurrentYearMonth());

  const year = parseInt(yearMonth.split("-")[0]);
  const month = parseInt(yearMonth.split("-")[1]);

  const summary = useQuery(api.records.monthlySummary, { yearMonth });

  const goToPrevMonth = () => {
    const d = new Date(year, month - 2, 1);
    setYearMonth(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    );
  };

  const goToNextMonth = () => {
    const d = new Date(year, month, 1);
    setYearMonth(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.monthSelector}>
        <TouchableOpacity onPress={goToPrevMonth} style={[styles.arrowBtn, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.monthText, { color: colors.text }]}>
          {MONTHS[month - 1]} {year}
        </Text>
        <TouchableOpacity onPress={goToNextMonth} style={[styles.arrowBtn, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="chevron-forward" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {summary && (
        <>
          <View style={styles.summaryRow}>
            <SummaryCard
              title="Total Earning"
              amount={summary.totalAmount}
              icon="trending-up"
              color={colors.primary}
              subtitle={`${summary.totalRecords} records`}
            />
          </View>

          <View style={styles.summaryRow}>
            <SummaryCard
              title="Cash"
              amount={summary.cashAmount}
              icon="cash"
              color={colors.cash}
            />
            <View style={{ width: 10 }} />
            <SummaryCard
              title="Online/UPI"
              amount={summary.onlineAmount}
              icon="phone-portrait"
              color={colors.online}
            />
          </View>

          {summary.staffEarnings.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Staff Earnings</Text>
              {summary.staffEarnings.map((s, i) => (
                <View key={i} style={[styles.staffRow, { backgroundColor: colors.surface }]}>
                  <View style={styles.staffInfo}>
                    <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
                      <Text style={[styles.avatarText, { color: colors.primary }]}>
                        {s.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <Text style={[styles.staffName, { color: colors.text }]}>{s.name}</Text>
                  </View>
                  <Text style={[styles.staffAmount, { color: colors.primary }]}>
                    ₹{s.amount.toLocaleString("en-IN")}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {Object.keys(summary.dailyTotals).length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Daily Breakdown</Text>
              {Object.entries(summary.dailyTotals)
                .sort(([a], [b]) => b.localeCompare(a))
                .map(([date, total]) => (
                  <View key={date} style={[styles.dailyRow, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.dailyDate, { color: colors.text }]}>
                      {new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        weekday: "short",
                      })}
                    </Text>
                    <Text style={[styles.dailyAmount, { color: colors.text }]}>
                      ₹{(total as number).toLocaleString("en-IN")}
                    </Text>
                  </View>
                ))}
            </View>
          )}
        </>
      )}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  monthSelector: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 10,
  },
  arrowBtn: {
    padding: 8,
    borderRadius: 10,
  },
  monthText: {
    fontSize: SIZES.xl,
    fontWeight: "700",
    minWidth: 160,
    textAlign: "center",
  },
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: SIZES.padding,
    marginTop: 10,
  },
  section: {
    paddingHorizontal: SIZES.padding,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: "700",
    marginBottom: 10,
  },
  staffRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 8,
  },
  staffInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: SIZES.lg,
    fontWeight: "700",
  },
  staffName: {
    fontSize: SIZES.md,
    fontWeight: "600",
  },
  staffAmount: {
    fontSize: SIZES.lg,
    fontWeight: "700",
  },
  dailyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 6,
  },
  dailyDate: {
    fontSize: SIZES.md,
    fontWeight: "500",
  },
  dailyAmount: {
    fontSize: SIZES.md,
    fontWeight: "700",
  },
});
