import { router } from "expo-router";
import React, { useCallback, useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Feather,
  Ionicons,
} from "@expo/vector-icons";

import { useFocusEffect } from "@react-navigation/native";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

import { auth, db } from "../../firebaseconfig";

import DateTimePicker from "react-native-ui-datepicker";
import dayjs from "dayjs";
import Modal from "react-native-modal";

export default function ProfileScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(dayjs());
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");

  const [showDatePicker, setShowDatePicker] = useState(false);

  const age = dayjs().diff(dob, "year");

  const clearFields = () => {
    setFirstName("");
    setLastName("");
    setDob(dayjs());
    setPhone("");
    setAddress("");
    setEmail("");
  };

  useFocusEffect(
    useCallback(() => {
      const fetchUser = async () => {
        try {
          clearFields();

          const currentUserId = auth.currentUser?.uid;

          if (!currentUserId) {
            router.replace("/");
            return;
          }

          const userRef = doc(db, "users", currentUserId);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();

            setFirstName(userData.firstName || "");
            setLastName(userData.lastName || "");
            setDob(userData.dob ? dayjs(userData.dob) : dayjs());
            setPhone(userData.phone || "");
            setAddress(userData.address || "");
            setEmail(userData.email || "");
          }
        } catch (error) {
          console.log(error);
        }
      };

      fetchUser();
    }, [])
  );

  const handleSave = async () => {
    try {
      const currentUserId = auth.currentUser?.uid;

      if (!currentUserId) {
        alert("No user logged in");
        router.replace("/");
        return;
      }

      const userRef = doc(db, "users", currentUserId);

      await updateDoc(userRef, {
        firstName,
        lastName,
        dob: dob.format("YYYY-MM-DD"),
        age,
        phone,
        address,
        email,
      });

      alert("Profile Updated!");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      clearFields();
      router.replace("/");
    } catch (error) {
      console.log(error);
      alert("Logout Failed");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
        }}
      >
        <View style={styles.aboveSection}>
          <Text style={styles.title}>Profile Information</Text>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={22}
              color="#D64545"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.profileContainer}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={55}
              color="#3B2416"
            />
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Feather
              name="edit-2"
              size={16}
              color="#FFF"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>First Name</Text>

            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
              placeholderTextColor="#B8B0AA"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Last Name</Text>

            <TextInput
              style={styles.input}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
              placeholderTextColor="#B8B0AA"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Date of Birth</Text>

            <TouchableOpacity
              style={styles.dateContainer}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateText}>
                {dob.format("MMMM DD, YYYY")}
              </Text>

              <Ionicons
                name="calendar-outline"
                size={22}
                color="#8B4513"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Age</Text>

            <View style={styles.ageContainer}>
              <Text style={styles.ageText}>
                {age} years old
              </Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>

            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Enter phone number"
              placeholderTextColor="#B8B0AA"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address</Text>

            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter address"
              placeholderTextColor="#B8B0AA"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>

            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter email"
              placeholderTextColor="#B8B0AA"
            />
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>
              Save Changes
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        isVisible={showDatePicker}
        onBackdropPress={() => setShowDatePicker(false)}
      >
        <View style={styles.calendarModal}>
          <DateTimePicker
            mode="single"
            date={dob}
            onChange={(params) => {
              setDob(dayjs(params.date));
              setShowDatePicker(false);
            }}
          />
        </View>
      </Modal>

      <View style={styles.bottomTab}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "./home",
              params: {
                userId: auth.currentUser?.uid,
              },
            })
          }
        >
          <Ionicons
            name="home-outline"
            size={24}
            color="#2D1B12"
          />
          <Text style={styles.tabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "./mypets",
              params: {
                userId: auth.currentUser?.uid,
              },
            })
          }
        >
          <Ionicons
            name="paw-outline"
            size={24}
            color="#2D1B12"
          />
          <Text style={styles.tabText}>My Pets</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.scanButton}>
          <Ionicons
            name="scan-outline"
            size={30}
            color="#7B3F1D"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#2D1B12"
          />
          <Text style={styles.tabText}>Bookings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons
            name="person"
            size={24}
            color="#7B3F1D"
          />
          <Text style={styles.activeTabText}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F6",
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2D1B12",
    marginTop: 25,
    marginHorizontal: 24,
  },

  aboveSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoutButton: {
    height: 50,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#F1C5C5",
    backgroundColor: "#FFF5F5",
    marginLeft: 25,
    padding: 12,
    marginTop: 20,
  },

  profileContainer: {
    alignItems: "center",
    marginTop: 25,
    marginBottom: 30,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 999,
    backgroundColor: "#E9E4DF",
    justifyContent: "center",
    alignItems: "center",
  },

  editButton: {
    position: "absolute",
    bottom: 0,
    right: 130,
    backgroundColor: "#8B4513",
    width: 34,
    height: 34,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FAF8F6",
  },

  formContainer: {
    paddingHorizontal: 24,
  },

  inputGroup: {
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#3B2416",
    marginBottom: 8,
  },

  input: {
    height: 58,
    backgroundColor: "#FFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4DDD7",
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#2D1B12",
  },

  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4DDD7",
    paddingHorizontal: 18,
    height: 58,
    justifyContent: "space-between",
  },

  dateText: {
    fontSize: 16,
    color: "#2D1B12",
  },

  ageContainer: {
    height: 58,
    backgroundColor: "#F3F3F3",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4DDD7",
    paddingHorizontal: 18,
    justifyContent: "center",
  },

  ageText: {
    fontSize: 16,
    color: "#2D1B12",
    fontWeight: "600",
  },

  calendarModal: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 15,
  },

  saveButton: {
    height: 60,
    backgroundColor: "#8B4513",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  saveButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  bottomTab: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#EFE7DF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 15,
  },

  tabItem: {
    alignItems: "center",
  },

  tabText: {
    fontSize: 12,
    marginTop: 4,
    color: "#2D1B12",
  },

  activeTabText: {
    fontSize: 12,
    marginTop: 4,
    color: "#7B3F1D",
    fontWeight: "700",
  },

  scanButton: {
    width: 70,
    height: 70,
    borderRadius: 999,
    backgroundColor: "#F4D8A8",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -35,
  },
});