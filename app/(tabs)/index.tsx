import React, { useState } from "react";
import { router } from "expo-router";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { auth } from "../../firebaseconfig";

import { signInWithEmailAndPassword } from "firebase/auth";

export default function SignInScreen() {
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const userId = userCredential.user.uid;

      alert("Login Successful!");

      router.push({
        pathname: "/home",
        params: {
          userId,
        },
      });
    } catch (error) {
      console.log(error);
      alert("Invalid Email or Password");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Top Background */}
        <View style={styles.topSection}>
          {/* Paw Prints */}
          <Text style={[styles.paw, styles.paw1]}>🐾</Text>
          <Text style={[styles.paw, styles.paw2]}>🐾</Text>
          <Text style={[styles.paw, styles.paw3]}>🐾</Text>
          <Text style={[styles.paw, styles.paw4]}>🐾</Text>
          <Text style={[styles.paw, styles.paw5]}>🐾</Text>
        </View>

        {/* Main White Container */}
        <View style={styles.formContainer}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>
              🐶 XP🐾wsure
            </Text>
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Email Address
            </Text>

            <TextInput
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email"
            />
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              style={styles.input}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
            />
          </View>

          {/* Remember + Forgot */}
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.rememberContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={styles.checkbox}>
                {rememberMe && (
                  <Ionicons
                    name="checkmark"
                    size={14}
                    color="#8B4513"
                  />
                )}
              </View>

              <Text style={styles.rememberText}>
                Remember me
              </Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.forgotText}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={styles.signInButton}
            onPress={handleLogin}
          >
            <Text style={styles.signInText}>
              Sign In
            </Text>
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() => router.push("./registerfirestore")}
            >
              <Text style={styles.signUpText}>
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM TAB */}
      <View style={styles.bottomTab}></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5DFC4",
  },

  topSection: {
    height: 210,
    backgroundColor: "#F5DFC4",
    position: "relative",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 55,
    marginLeft: 20,
  },

  backText: {
    fontSize: 20,
    color: "#3B2416",
    fontWeight: "600",
  },

  paw: {
    position: "absolute",
    fontSize: 55,
    opacity: 0.35,
  },

  paw1: {
    top: 15,
    left: 140,
  },

  paw2: {
    top: 10,
    right: 30,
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

  tabItem: {
    alignItems: "center",
  },

  tabText: {
    fontSize: 12,
    marginTop: 4,
  },

  activeTabText: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: "700",
  },

  scanButton: {
    width: 68,
    height: 68,
    borderRadius: 999,
    backgroundColor: "#F5D9AA",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -35,
  },

  paw3: {
    top: 70,
    left: 25,
  },

  paw4: {
    top: 85,
    right: 90,
  },

  paw5: {
    top: 90,
    right: 10,
  },

  formContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
    marginTop: -20,
    paddingHorizontal: 28,
    paddingTop: 25,
    paddingBottom: 80,
    minHeight: 700,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },

  logo: {
    fontSize: 36,
    fontWeight: "900",
    color: "#3B2416",
  },

  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    color: "#3B2416",
    marginBottom: 8,
    fontWeight: "600",
  },

  input: {
    height: 55,
    borderWidth: 1.5,
    borderColor: "#D9C7B8",
    borderRadius: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    backgroundColor: "#FFF",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 30,
  },

  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: "#8B4513",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },

  rememberText: {
    color: "#8A817C",
    fontSize: 14,
  },

  forgotText: {
    color: "#8B4513",
    fontSize: 14,
    fontWeight: "700",
  },

  signInButton: {
    backgroundColor: "#8B4513",
    height: 58,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  signInText: {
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
    color: "#8A817C",
    fontSize: 14,
    marginRight: 4,
  },

  signUpText: {
    color: "#8B4513",
    fontSize: 14,
    fontWeight: "700",
  },
});