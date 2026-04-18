import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";

interface RecordCardProps {
  clientName: string;
  serviceName: string;
  staffName: string;
  amount: number;
  paymentMode: "cash" | "online" | "upi";
  time: string;
  notes?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

const paymentLabels = {
  cash: "Cash",
  online: "Online",
  upi: "UPI",
};

export default function RecordCard({
  clientName,
  serviceName,
  staffName,
  amount,
  paymentMode,
  time,
  notes,
  onEdit,
  onDelete,
}: RecordCardProps) {
  const { colors } = useTheme();

  const paymentColors = {
    cash: colors.cash,
    online: colors.online,
    upi: colors.upi,
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View style={styles.header}>
        <View style={styles.clientRow}>
          <Text style={[styles.clientName, { color: colors.text }]}>{clientName}</Text>
          <Text style={[styles.time, { color: colors.textSecondary }]}>{time}</Text>
        </View>
        <View style={styles.actions}>
          {onEdit && (
            <TouchableOpacity onPress={onEdit} style={[styles.actionBtn, { marginRight: 8 }]}>
              <Ionicons name="pencil" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
              <Ionicons name="trash-outline" size={16} color={colors.error} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="cut" size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{serviceName}</Text>
        </View>
        <View style={[styles.detailRow, { marginRight: 16 }]}>
          <Ionicons name="person" size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{staffName}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View
          style={[
            styles.paymentBadge,
            { backgroundColor: paymentColors[paymentMode] + "20" },
          ]}
        >
          <Text
            style={[
              styles.paymentText,
              { color: paymentColors[paymentMode] },
            ]}
          >
            {paymentLabels[paymentMode]}
          </Text>
        </View>
        <Text style={[styles.amount, { color: colors.text }]}>₹{amount}</Text>
      </View>

      {notes ? <Text style={[styles.notes, { color: colors.textSecondary }]}>{notes}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  clientRow: {
    flex: 1,
  },
  clientName: {
    fontSize: SIZES.lg,
    fontWeight: "700",
  },
  time: {
    fontSize: SIZES.xs,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
  },
  actionBtn: {
    padding: 4,
  },
  details: {
    flexDirection: "row",
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailText: {
    fontSize: SIZES.sm,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  paymentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  paymentText: {
    fontSize: SIZES.sm,
    fontWeight: "600",
  },
  amount: {
    fontSize: SIZES.xl,
    fontWeight: "700",
  },
  notes: {
    fontSize: SIZES.sm,
    marginTop: 8,
    fontStyle: "italic",
  },
});
