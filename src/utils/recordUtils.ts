import { Alert } from "react-native";

export function confirmDeleteRecord(
  deleteFn: (args: { id: any }) => void,
  id: any
) {
  Alert.alert("Delete Record", "Are you sure you want to delete this record?", [
    { text: "Cancel", style: "cancel" },
    {
      text: "Delete",
      style: "destructive",
      onPress: () => deleteFn({ id }),
    },
  ]);
}
