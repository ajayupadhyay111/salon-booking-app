import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useQuery, useMutation } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../convex/_generated/api";
import { SIZES, PAYMENT_MODES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import { getToday, getCurrentTime } from "../utils/dateUtils";

export default function AddRecordScreen({ navigation, route }: any) {
  const { colors } = useTheme();
  const editRecord = route?.params?.record;
  const isEditing = !!editRecord;

  const [clientName, setClientName] = useState(editRecord?.clientName || "");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [amount, setAmount] = useState(editRecord?.amount?.toString() || "");
  const [paymentMode, setPaymentMode] = useState<"cash" | "online" | "upi">(
    editRecord?.paymentMode || "cash"
  );
  const [date, setDate] = useState(editRecord?.date || getToday());
  const [time, setTime] = useState(editRecord?.time || getCurrentTime());
  const [notes, setNotes] = useState(editRecord?.notes || "");

  const services = useQuery(api.services.list);
  const staffList = useQuery(api.staff.list);
  const addRecord = useMutation(api.records.add);
  const updateRecord = useMutation(api.records.update);

  useEffect(() => {
    if (editRecord && services && staffList) {
      const svc = services.find((s) => s._id === editRecord.serviceId);
      const stf = staffList.find((s) => s._id === editRecord.staffId);
      if (svc) setSelectedService(svc);
      if (stf) setSelectedStaff(stf);
    }
  }, [editRecord, services, staffList]);

  const handleServiceSelect = (service: any) => {
    setSelectedService(service);
    if (!amount || amount === selectedService?.price?.toString()) {
      setAmount(service.price.toString());
    }
  };

  const handleSave = async () => {
    if (!clientName.trim()) {
      Alert.alert("Error", "Please enter client name");
      return;
    }
    if (!selectedService) {
      Alert.alert("Error", "Please select a service");
      return;
    }
    if (!selectedStaff) {
      Alert.alert("Error", "Please select a staff member");
      return;
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }

    const data = {
      clientName: clientName.trim(),
      serviceId: selectedService._id,
      serviceName: selectedService.name,
      staffId: selectedStaff._id,
      staffName: selectedStaff.name,
      amount: Number(amount),
      paymentMode,
      date,
      time,
      notes: notes.trim() || undefined,
    };

    if (isEditing) {
      await updateRecord({ id: editRecord._id, ...data });
    } else {
      await addRecord(data);
    }

    navigation.goBack();
  };

  const inputStyle = [styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.label, { color: colors.text }]}>Client Name</Text>
        <TextInput
          style={inputStyle}
          value={clientName}
          onChangeText={setClientName}
          placeholder="Client name"
          placeholderTextColor={colors.textSecondary}
        />

        <Text style={[styles.label, { color: colors.text }]}>Service</Text>
        {services && services.length > 0 ? (
          <View style={styles.chipRow}>
            {services.map((s) => (
              <TouchableOpacity
                key={s._id}
                style={[
                  styles.chip,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedService?._id === s._id && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => handleServiceSelect(s)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: colors.text },
                    selectedService?._id === s._id && { color: "#FFF" },
                  ]}
                >
                  {s.name} - ₹{s.price}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <TouchableOpacity
            style={[styles.emptyChip, { backgroundColor: colors.primaryLight }]}
            onPress={() => navigation.navigate("Services")}
          >
            <Ionicons name="add-circle-outline" size={16} color={colors.primary} />
            <Text style={[styles.emptyChipText, { color: colors.primary }]}>Add services first</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.label, { color: colors.text }]}>Staff</Text>
        {staffList && staffList.length > 0 ? (
          <View style={styles.chipRow}>
            {staffList.map((s) => (
              <TouchableOpacity
                key={s._id}
                style={[
                  styles.chip,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedStaff?._id === s._id && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => setSelectedStaff(s)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: colors.text },
                    selectedStaff?._id === s._id && { color: "#FFF" },
                  ]}
                >
                  {s.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <TouchableOpacity
            style={[styles.emptyChip, { backgroundColor: colors.primaryLight }]}
            onPress={() => navigation.navigate("Staff")}
          >
            <Ionicons name="add-circle-outline" size={16} color={colors.primary} />
            <Text style={[styles.emptyChipText, { color: colors.primary }]}>Add staff first</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.label, { color: colors.text }]}>Amount (₹)</Text>
        <TextInput
          style={inputStyle}
          value={amount}
          onChangeText={setAmount}
          placeholder="Amount"
          placeholderTextColor={colors.textSecondary}
          keyboardType="numeric"
        />

        <Text style={[styles.label, { color: colors.text }]}>Payment Mode</Text>
        <View style={styles.chipRow}>
          {PAYMENT_MODES.map((mode) => (
            <TouchableOpacity
              key={mode.key}
              style={[
                styles.chip,
                { backgroundColor: colors.surface, borderColor: colors.border },
                paymentMode === mode.key && {
                  backgroundColor: mode.color,
                  borderColor: mode.color,
                },
              ]}
              onPress={() => setPaymentMode(mode.key)}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: colors.text },
                  paymentMode === mode.key && { color: "#FFF" },
                ]}
              >
                {mode.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.dateTimeRow}>
          <View style={styles.dateTimeField}>
            <Text style={[styles.label, { color: colors.text }]}>Date</Text>
            <TextInput
              style={inputStyle}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textSecondary}
            />
          </View>
          <View style={styles.dateTimeField}>
            <Text style={[styles.label, { color: colors.text }]}>Time</Text>
            <TextInput
              style={inputStyle}
              value={time}
              onChangeText={setTime}
              placeholder="HH:MM"
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        </View>

        <Text style={[styles.label, { color: colors.text }]}>Notes (Optional)</Text>
        <TextInput
          style={[...inputStyle, styles.notesInput]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Any notes..."
          placeholderTextColor={colors.textSecondary}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.primary, shadowColor: colors.primary }]} onPress={handleSave}>
          <Ionicons name="checkmark" size={20} color="#FFF" />
          <Text style={styles.saveButtonText}>
            {isEditing ? "Update Record" : "Save Record"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
    paddingTop: 10,
  },
  label: {
    fontSize: SIZES.md,
    fontWeight: "600",
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: SIZES.lg,
    borderWidth: 1,
  },
  notesInput: {
    height: 80,
    textAlignVertical: "top",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginRight: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: SIZES.md,
    fontWeight: "500",
  },
  emptyChip: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  emptyChipText: {
    fontSize: SIZES.md,
    fontWeight: "500",
  },
  dateTimeRow: {
    flexDirection: "row",
    marginRight: 12,
  },
  dateTimeField: {
    flex: 1,
  },
  saveButton: {
    borderRadius: SIZES.radius,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    marginTop: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: SIZES.lg,
    fontWeight: "700",
  },
});
