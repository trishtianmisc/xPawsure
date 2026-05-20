import { router } from "expo-router";
import React, { useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import DateTimePicker from "react-native-ui-datepicker";
import dayjs from "dayjs";
import Modal from "react-native-modal";
import { Ionicons } from "@expo/vector-icons";

import { auth, db } from "../../firebaseconfig";

import { createUserWithEmailAndPassword } from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

export default function SignUpScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(dayjs());
  const age = dayjs().diff(dob, "year");

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [checked, setChecked] = useState(false);

  const handleSignUp = async () => {
    if (!firstName || !lastName || !email || !password) {
      alert("Please fill in all required fields");
      return;
    }

    if (!checked) {
      alert("Please accept the Terms & Conditions");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const uid = userCredential.user.uid;

      await setDoc(doc(db, "users", uid), {
        firstName,
        lastName,
        dob: dob.format("YYYY-MM-DD"),
        age,
        phone,
        address,
        email: email.trim(),
        createdAt: new Date(),
      });

      alert("Account created!");

      router.push("/");
    } catch (error) {
      console.log(error);
      alert("Error creating account");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Ionicons name="chevron-back" size={26} color="#3B2416" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Text style={[styles.paw, styles.paw1]}>🐾</Text>
          <Text style={[styles.paw, styles.paw2]}>🐾</Text>
          <Text style={[styles.paw, styles.paw3]}>🐾</Text>
          <Text style={[styles.paw, styles.paw4]}>🐾</Text>
          <Text style={[styles.paw, styles.paw5]}>🐾</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.title}>Get Started</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>First Name</Text>
            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Last Name</Text>
            <TextInput
              style={styles.input}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Date of Birth</Text>

            <TouchableOpacity
              style={styles.dateInputContainer}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateText}>
                {dob.format("MMMM DD, YYYY")}
              </Text>

              <Ionicons name="calendar-outline" size={22} color="#8B4513" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Age</Text>

            <View style={styles.ageContainer}>
              <Text style={styles.ageText}>{age} years old</Text>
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
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter address"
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
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter password"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Confirm password"
            />
          </View>

          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setChecked(!checked)}
          >
            <View style={styles.checkbox}>
              {checked && (
                <Ionicons name="checkmark" size={16} color="#8B4513" />
              )}
            </View>

            <Text style={styles.checkboxText}>
              I have read the <Text style={styles.bold}>Terms & Conditions</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
            <Text style={styles.signUpText}>Sign up</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.signInText}>Sign in</Text>
            </TouchableOpacity>
          </View>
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

      <View style={styles.bottomTab}></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ageContainer: {
    height: 55,
    borderWidth: 1.5,
    borderColor: "#D9C7B8",
    borderRadius: 18,
    paddingHorizontal: 18,
    backgroundColor: "#F3F3F3",
    justifyContent: "center",
  },

  ageText: {
    fontSize: 16,
    color: "#3B2416",
  },

  bottomTab: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 15,
  },

  container: {
    flex: 1,
    backgroundColor: "#F5DFC4",
  },

  topSection: {
    height: 150,
    backgroundColor: "#F5DFC4",
    position: "relative",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    marginLeft: 20,
  },

  backText: {
    fontSize: 22,
    color: "#3B2416",
    fontWeight: "600",
  },

  paw: {
    position: "absolute",
    fontSize: 60,
    opacity: 0.3,
  },

  paw1: {
    top: 30,
    right: 30,
  },

  paw2: {
    top: 80,
    left: 40,
  },

  paw3: {
    top: 120,
    right: 100,
  },

  paw4: {
    top: 20,
    left: 120,
    opacity: 0.15,
  },

  paw5: {
    top: 120,
    right: 10,
    opacity: 0.2,
  },

  formContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    marginTop: -20,
    paddingHorizontal: 28,
    paddingTop: 35,
    paddingBottom: 50,
  },

  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#3B2416",
    textAlign: "center",
    marginBottom: 35,
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 16,
    color: "#3B2416",
    marginBottom: 8,
    fontWeight: "600",
  },

  input: {
    height: 55,
    borderWidth: 1.5,
    borderColor: "#D9C7B8",
    borderRadius: 18,
    paddingHorizontal: 18,
    fontSize: 16,
    backgroundColor: "#FFF",
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1.5,
    borderColor: "#8B4513",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  checkboxText: {
    fontSize: 15,
    color: "#3B2416",
  },

  bold: {
    fontWeight: "700",
  },

  signUpButton: {
    backgroundColor: "#8B4513",
    height: 60,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },

  signUpText: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#6B4B3E",
    fontSize: 15,
  },

  signInText: {
    color: "#8B4513",
    fontSize: 15,
    fontWeight: "700",
  },

  dateInputContainer: {
    height: 55,
    borderWidth: 1.5,
    borderColor: "#D9C7B8",
    borderRadius: 18,
    paddingHorizontal: 18,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dateText: {
    fontSize: 16,
    color: "#3B2416",
  },

  calendarModal: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 15,
  },
});