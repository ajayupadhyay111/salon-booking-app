import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { useQuery, useMutation } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../convex/_generated/api";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import EmptyState from "../components/EmptyState";

export default function StaffScreen() {
  const { colors } = useTheme();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [editingId, setEditingId] = useState<any>(null);

  const staffList = useQuery(api.staff.list);
  const addStaff = useMutation(api.staff.add);
  const updateStaff = useMutation(api.staff.update);
  const removeStaff = useMutation(api.staff.remove);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter staff name");
      return;
    }

    if (editingId) {
      await updateStaff({
        id: editingId,
        name: name.trim(),
        phone: phone.trim() || undefined,
      });
      setEditingId(null);
    } else {
      await addStaff({
        name: name.trim(),
        phone: phone.trim() || undefined,
      });
    }

    setName("");
    setPhone("");
  };

  const handleEdit = (item: any) => {
    setEditingId(item._id);
    setName(item.name);
    setPhone(item.phone || "");
  };

  const handleDelete = (id: any, staffName: string) => {
    Alert.alert(
      "Remove Staff",
      `Are you sure you want to remove ${staffName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => removeStaff({ id }),
        },
      ]
    );
  };

  const handleCancel = () => {
    setEditingId(null);
    setName("");
    setPhone("");
  };

  const inputStyle = [styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.form, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={setName}
          placeholder="Staff name"
          placeholderTextColor={colors.textSecondary}
        />
        <TextInput
          style={inputStyle}
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone (optional)"
          placeholderTextColor={colors.textSecondary}
          keyboardType="phone-pad"
        />
        <View style={styles.formButtons}>
          {editingId && (
            <TouchableOpacity style={[styles.cancelBtn, { borderColor: colors.border }]} onPress={handleCancel}>
              <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary }]} onPress={handleSave}>
            <Ionicons
              name={editingId ? "checkmark" : "add"}
              size={18}
              color="#FFF"
            />
            <Text style={styles.addBtnText}>
              {editingId ? "Update" : "Add Staff"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={staffList}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            title="No staff members yet"
            subtitle="Add from above"
          />
        }
        renderItem={({ item }) => (
          <View style={[styles.staffCard, { backgroundColor: colors.surface }]}>
            <View style={styles.staffInfo}>
              <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.avatarText, { color: colors.primary }]}>
                  {item.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View>
                <Text style={[styles.staffName, { color: colors.text }]}>{item.name}</Text>
                {item.phone && (
                  <Text style={[styles.staffPhone, { color: colors.textSecondary }]}>{item.phone}</Text>
                )}
              </View>
            </View>
            <View style={styles.staffActions}>
              <TouchableOpacity
                onPress={() => handleEdit(item)}
                style={styles.iconBtn}
              >
                <Ionicons name="pencil" size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item._id, item.name)}
                style={styles.iconBtn}
              >
                <Ionicons name="trash-outline" size={18} color={colors.error} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: SIZES.padding,
    marginBottom: 10,
    borderBottomWidth: 1,
  },
  input: {
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: SIZES.lg,
    borderWidth: 1,
  },
  formButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
  },
  addBtn: {
    borderRadius: SIZES.radius,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 6,
  },
  addBtnText: {
    color: "#FFF",
    fontSize: SIZES.md,
    fontWeight: "600",
  },
  cancelBtn: {
    borderRadius: SIZES.radius,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
  },
  cancelBtnText: {
    fontSize: SIZES.md,
    fontWeight: "600",
  },
  list: {
    padding: SIZES.padding,
  },
  staffCard: {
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
    marginLeft: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: SIZES.xl,
    fontWeight: "700",
  },
  staffName: {
    fontSize: SIZES.lg,
    fontWeight: "600",
  },
  staffPhone: {
    fontSize: SIZES.sm,
    marginTop: 2,
  },
  staffActions: {
    flexDirection: "row",
    marginBottom: 10,
  },
  iconBtn: {
    padding: 6,
  },
});
