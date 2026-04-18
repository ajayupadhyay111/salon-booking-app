import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import RecordCard from "../components/RecordCard";
import SummaryCard from "../components/SummaryCard";
import EmptyState from "../components/EmptyState";
import { getToday } from "../utils/dateUtils";
import { confirmDeleteRecord } from "../utils/recordUtils";

export default function CalendarScreen({ navigation }: any) {
  const { colors, isDark } = useTheme();
  const [selectedDate, setSelectedDate] = useState(getToday());
  const records = useQuery(api.records.listByDate, { date: selectedDate });
  const summary = useQuery(api.records.dailySummary, { date: selectedDate });
  const deleteRecord = useMutation(api.records.remove);

  const formattedDate = new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Calendar
        key={isDark ? "dark" : "light"}
        onDayPress={(day: any) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: colors.primary,
          },
        }}
        theme={{
          backgroundColor: colors.background,
          calendarBackground: colors.surface,
          selectedDayBackgroundColor: colors.primary,
          todayTextColor: colors.primary,
          arrowColor: colors.primary,
          dayTextColor: colors.text,
          monthTextColor: colors.text,
          textSectionTitleColor: colors.textSecondary,
          textDisabledColor: colors.border,
          textDayFontWeight: "500",
          textMonthFontWeight: "700",
          textDayHeaderFontWeight: "600",
        }}
        style={[styles.calendar, { shadowColor: isDark ? "transparent" : "#000" }]}
      />

      <View style={styles.dateHeader}>
        <Text style={[styles.dateText, { color: colors.text }]}>{formattedDate}</Text>
      </View>

      {summary && (
        <View style={styles.summaryRow}>
          <SummaryCard
            title="Total"
            amount={summary.totalAmount}
            icon="wallet"
            color={colors.primary}
            subtitle={`${summary.totalRecords} records`}
          />
          <View style={{ width: 10 }} />
          <SummaryCard
            title="Cash"
            amount={summary.cashAmount}
            icon="cash"
            color={colors.cash}
          />
        </View>
      )}

      <View style={styles.recordsSection}>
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
            icon="calendar-outline"
            title="No records for this day"
            subtitle="Select another date"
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
  calendar: {
    marginHorizontal: SIZES.padding,
    marginTop: 10,
    borderRadius: SIZES.radius,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  dateHeader: {
    paddingHorizontal: SIZES.padding,
    paddingTop: 16,
    paddingBottom: 6,
  },
  dateText: {
    fontSize: SIZES.lg,
    fontWeight: "600",
  },
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: SIZES.padding,
    marginTop: 8,
  },
  recordsSection: {
    paddingHorizontal: SIZES.padding,
    marginTop: 16,
    paddingBottom: 30,
  },
});
