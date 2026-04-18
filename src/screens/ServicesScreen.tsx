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

export default function ServicesScreen() {
  const { colors } = useTheme();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<any>(null);

  const servicesList = useQuery(api.services.list);
  const addService = useMutation(api.services.add);
  const updateService = useMutation(api.services.update);
  const removeService = useMutation(api.services.remove);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter service name");
      return;
    }
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      Alert.alert("Error", "Please enter a valid price");
      return;
    }

    if (editingId) {
      await updateService({
        id: editingId,
        name: name.trim(),
        price: Number(price),
      });
      setEditingId(null);
    } else {
      await addService({
        name: name.trim(),
        price: Number(price),
      });
    }

    setName("");
    setPrice("");
  };

  const handleEdit = (item: any) => {
    setEditingId(item._id);
    setName(item.name);
    setPrice(item.price.toString());
  };

  const handleDelete = (id: any, serviceName: string) => {
    Alert.alert(
      "Remove Service",
      `Are you sure you want to remove "${serviceName}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => removeService({ id }),
        },
      ]
    );
  };

  const handleCancel = () => {
    setEditingId(null);
    setName("");
    setPrice("");
  };

  const inputStyle = [styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.form, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={setName}
          placeholder="Service name (e.g. Haircut)"
          placeholderTextColor={colors.textSecondary}
        />
        <TextInput
          style={inputStyle}
          value={price}
          onChangeText={setPrice}
          placeholder="Price (₹)"
          placeholderTextColor={colors.textSecondary}
          keyboardType="numeric"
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
              {editingId ? "Update" : "Add Service"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={servicesList}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="cut-outline"
            title="No services yet"
            subtitle="Add from above"
          />
        }
        renderItem={({ item }) => (
          <View style={[styles.serviceCard, { backgroundColor: colors.surface }]}>
            <View style={styles.serviceInfo}>
              <View style={[styles.iconWrap, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name="cut" size={18} color={colors.primary} />
              </View>
              <View>
                <Text style={[styles.serviceName, { color: colors.text }]}>{item.name}</Text>
                <Text style={[styles.servicePrice, { color: colors.primary }]}>₹{item.price}</Text>
              </View>
            </View>
            <View style={styles.serviceActions}>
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
  serviceCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: SIZES.radius,
    padding: 14,
    marginBottom: 8,
  },
  serviceInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  serviceName: {
    fontSize: SIZES.lg,
    fontWeight: "600",
  },
  servicePrice: {
    fontSize: SIZES.md,
    fontWeight: "700",
    marginTop: 2,
  },
  serviceActions: {
    flexDirection: "row",
    marginBottom: 10,
  },
  iconBtn: {
    padding: 6,
  },
});
