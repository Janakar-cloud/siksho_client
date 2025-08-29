import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { clearAllStorage } from "../../../utils/storage";
import { useNavigation } from "@react-navigation/native";

const settingsOptions = [
  { title: "My Activity", icon: "bar-chart" },
  { title: "App Settings", icon: "sliders" },
  { title: "Privacy Settings", icon: "shield" },
  { title: "Payments History", icon: "money" },
  { title: "Account Management", icon: "user" },
  { title: "Explore Skisho", icon: "globe" },
  { title: "Help and Support", icon: "question-circle" },
  { title: "Add or Remove", icon: "user-plus" },
  { title: "Switch Account", icon: "exchange" },
  // { title: "FAQ", icon: "info-circle" },
  // { title: "Story Settings", icon: "info-circle" },
  // { title: "Tag Settings", icon: "info-circle" },
  // { title: "Bio Settings", icon: "info-circle" },
];

interface SettingOption {
  title: string;
  icon: string;
}

const OverAllOptions = () => {
  const navigation = useNavigation();
  const log_out = async () =>{
    try {
      await clearAllStorage();
      (navigation as any).navigate('Login');
    } catch (error) {
      console.error('Error clearing session:', error);
      (navigation as any).navigate('Login');
    }
  }
  const renderItem = ({ item }: { item: SettingOption }) => (
    <TouchableOpacity style={styles.optionContainer}>
      <View style={styles.optionContent}>
        <Icon name={item.icon} size={20} color="#333" style={styles.optionIconLeft} />
        <Text style={styles.optionText}>{item.title}</Text>
      </View>
      <Icon name="angle-right" size={20} color="#333" style={styles.optionIconRight} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={() => navigation.goBack()}>
        <Icon name="angle-left" size={23} color="#333" />
        <Text style={styles.headerTitle}>&nbsp;Settings</Text>
      </TouchableOpacity>

      <FlatList
        data={settingsOptions}
        renderItem={renderItem}
        keyExtractor={(item) => item.title}
        contentContainerStyle={styles.listContentContainer}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.logoutButton} onPress={log_out}>
        <View style={styles.gradientButton}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 25,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
  },
  listContentContainer: {
    paddingBottom: 120,
  },
  optionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  optionText: {
    fontSize: 18,
    color: "#333",
    marginLeft: 10,
    flex: 1,
  },
  optionIconLeft: {
    marginRight: 10,
  },
  optionIconRight: {
    marginLeft: 15,
    marginRight: 5,
  },
  logoutButton: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
  },
  gradientButton: {
    backgroundColor: "#7B42F6",
    paddingVertical: 15,
    borderRadius: 10,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default OverAllOptions;
