import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
} from "react-native";
import { useQuery, useMutation } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../convex/_generated/api";
import { SIZES } from "../constants";
import { useTheme } from "../context/ThemeContext";
import RecordCard from "../components/RecordCard";
import EmptyState from "../components/EmptyState";
import { confirmDeleteRecord } from "../utils/recordUtils";

export default function SearchScreen({ navigation }: any) {
  const { colors } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const results = useQuery(
    api.records.search,
    searchTerm.trim().length >= 2 ? { searchTerm: searchTerm.trim() } : "skip"
  );
  const deleteRecord = useMutation(api.records.remove);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholder="Search by client name..."
          placeholderTextColor={colors.textSecondary}
          autoFocus
        />
        {searchTerm.length > 0 && (
          <Ionicons
            name="close-circle"
            size={20}
            color={colors.textSecondary}
            onPress={() => setSearchTerm("")}
          />
        )}
      </View>

      <ScrollView style={styles.results}>
        {searchTerm.trim().length < 2 ? (
          <EmptyState
            icon="search"
            title="Type a client name"
            subtitle="At least 2 characters"
          />
        ) : results && results.length > 0 ? (
          <>
            <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
              {results.length} record{results.length > 1 ? "s" : ""} found
            </Text>
            {results.map((record) => (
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
            ))}
          </>
        ) : results ? (
          <EmptyState
            icon="person-outline"
            title="No records found"
            subtitle={`for "${searchTerm}"`}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: SIZES.padding,
    marginTop: 10,
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    paddingRight: 10,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: SIZES.lg,
  },
  results: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
    marginTop: 10,
  },
  resultCount: {
    fontSize: SIZES.sm,
    marginBottom: 10,
  },
});
