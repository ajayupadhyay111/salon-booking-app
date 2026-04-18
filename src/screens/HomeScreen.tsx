import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useQuery, useMutation } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../convex/_generated/api";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import RecordCard from "../components/RecordCard";
import SummaryCard from "../components/SummaryCard";
import EmptyState from "../components/EmptyState";
import { getToday } from "../utils/dateUtils";
import { confirmDeleteRecord } from "../utils/recordUtils";

export default function HomeScreen({ navigation }: any) {
  const { colors } = useTheme();
  const today = getToday();
  const records = useQuery(api.records.listByDate, { date: today });
  const summary = useQuery(api.records.dailySummary, { date: today });
  const deleteRecord = useMutation(api.records.remove);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.text }]}>Today's Summary</Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary, shadowColor: colors.primary }]}
          onPress={() => navigation.navigate("AddRecord")}
        >
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {summary && (
        <>
          <View style={styles.summaryRow}>
            <SummaryCard
              title="Total"
              amount={summary.totalAmount}
              icon="wallet"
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
            <View style={styles.staffSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Staff Earnings</Text>
              {summary.staffEarnings.map((s, i) => (
                <View key={i} style={[styles.staffRow, { backgroundColor: colors.surface }]}>
                  <View style={styles.staffInfo}>
                    <Ionicons name="person-circle" size={24} color={colors.primary} />
                    <Text style={[styles.staffName, { color: colors.text }]}>{s.name}</Text>
                  </View>
                  <Text style={[styles.staffAmount, { color: colors.primary }]}>₹{s.amount.toLocaleString("en-IN")}</Text>
                </View>
              ))}
            </View>
          )}
        </>
      )}

      <View style={styles.recordsSection}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's Records</Text>
        {records && records.length > 0 ? (
          records.map((record) => (
            <RecordCard
              key={record._id}
              clientName={record.clientName}
              serviceName={record.serviceName}
              staffName={record.staffName}
              amount={record.amount}
              paymentMode={record.paymentMode}
              time={record.time}
              notes={record.notes}
              onEdit={() => navigation.navigate("AddRecord", { record })}
              onDelete={() => confirmDeleteRecord(deleteRecord, record._id)}
            />
          ))
        ) : (
          <EmptyState
            icon="document-text-outline"
            title="No records yet"
            subtitle="Tap + to add a new record"
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SIZES.padding,
    paddingTop: 16,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: SIZES.xxl,
    fontWeight: "700",
  },
  date: {
    fontSize: SIZES.sm,
    marginTop: 2,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: SIZES.padding,
    marginTop: 10,
  },
  staffSection: {
    paddingHorizontal: SIZES.padding,
    marginTop: 16,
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
    padding: 12,
    marginBottom: 6,
  },
  staffInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  staffName: {
    fontSize: SIZES.md,
    fontWeight: "500",
  },
  staffAmount: {
    fontSize: SIZES.lg,
    fontWeight: "700",
  },
  recordsSection: {
    paddingHorizontal: SIZES.padding,
    marginTop: 16,
    paddingBottom: 30,
  },
});
