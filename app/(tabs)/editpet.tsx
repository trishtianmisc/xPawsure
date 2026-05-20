import React, { useEffect, useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../../firebaseconfig";

export default function EditPetScreen() {
  const params = useLocalSearchParams();

  const petId = Array.isArray(params.petId)
    ? params.petId[0]
    : params.petId;

  const userId = Array.isArray(params.userId)
    ? params.userId[0]
    : params.userId;

  const [petName, setPetName] = useState("");
  const [breed, setBreed] = useState("");
  const [weight, setWeight] = useState("");
  const [color, setColor] = useState("");
  const [microchip, setMicrochip] = useState("");
  const [allergies, setAllergies] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");

  useEffect(() => {
    const fetchPet = async () => {
      if (!petId) return;

      try {
        const petRef = doc(db, "pets", petId);
        const petSnap = await getDoc(petRef);

        if (petSnap.exists()) {
          const data: any = petSnap.data();

          setPetName(data.petName || "");
          setBreed(data.breed || "");
          setWeight(data.weight || "");
          setColor(data.color || "");
          setMicrochip(data.microchip || "");
          setAllergies(data.allergies || "");
          setMedicalNotes(data.medicalNotes || "");
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchPet();
  }, [petId]);

  const handleUpdatePet = async () => {
    if (!petId) return;

    try {
      await updateDoc(doc(db, "pets", petId), {
        petName,
        breed,
        weight,
        color,
        microchip,
        allergies,
        medicalNotes,
        updatedAt: new Date(),
      });

      Alert.alert("Success", "Pet information updated!");

      router.replace({
        pathname: "./petprofile",
        params: {
          petId,
          userId,
        },
      });
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to update pet.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 130,
        }}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.replace({
              pathname: "./petprofile",
              params: {
                petId,
                userId,
              },
            })
          }
        >
          <Ionicons
            name="chevron-back"
            size={26}
            color="#3B2416"
          />

          <Text style={styles.backText}>
            Back
          </Text>
        </TouchableOpacity>

        <Text style={styles.title}>
          Edit Pet Info
        </Text>

        <Text style={styles.label}>
          Pet Name
        </Text>

        <TextInput
          style={styles.input}
          value={petName}
          onChangeText={setPetName}
          placeholder="Enter pet name"
        />

        <Text style={styles.label}>
          Breed
        </Text>

        <TextInput
          style={styles.input}
          value={breed}
          onChangeText={setBreed}
          placeholder="Enter breed"
        />

        <Text style={styles.label}>
          Weight
        </Text>

        <TextInput
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
          placeholder="Enter weight"
        />

        <Text style={styles.label}>
          Color
        </Text>

        <TextInput
          style={styles.input}
          value={color}
          onChangeText={setColor}
          placeholder="Enter color"
        />

        <Text style={styles.label}>
          Microchip
        </Text>

        <TextInput
          style={styles.input}
          value={microchip}
          onChangeText={setMicrochip}
          placeholder="Enter microchip"
        />

        <Text style={styles.label}>
          Allergies
        </Text>

        <TextInput
          style={styles.input}
          value={allergies}
          onChangeText={setAllergies}
          placeholder="Enter allergies"
        />

        <Text style={styles.label}>
          Medical Notes
        </Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          value={medicalNotes}
          onChangeText={setMedicalNotes}
          placeholder="Enter medical notes"
          multiline
        />

        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdatePet}
        >
          <Text style={styles.updateText}>
            Update Info
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomTab}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "/home",
              params: {
                userId,
              },
            })
          }
        >
          <Ionicons
            name="home-outline"
            size={24}
            color="#000"
          />

          <Text style={styles.tabText}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "./mypets",
              params: {
                userId,
              },
            })
          }
        >
          <Ionicons
            name="paw"
            size={24}
            color="#8B4513"
          />

          <Text style={styles.activeTabText}>
            My Pets
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.scanButton}>
          <Ionicons
            name="scan-outline"
            size={32}
            color="#7B3F1D"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#000"
          />

          <Text style={styles.tabText}>
            Bookings
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "./ownerprofile",
              params: {
                userId,
              },
            })
          }
        >
          <Ionicons
            name="person-outline"
            size={24}
            color="#000"
          />

          <Text style={styles.tabText}>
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
    backgroundColor: "#F8F7F5",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  backText: {
    fontSize: 22,
    color: "#3B2416",
    fontWeight: "600",
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2D1B12",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3B2416",
    marginBottom: 8,
  },

  input: {
    height: 55,
    borderWidth: 1.5,
    borderColor: "#D9C7B8",
    borderRadius: 18,
    paddingHorizontal: 18,
    fontSize: 16,
    backgroundColor: "#FFF",
    marginBottom: 16,
  },

  textArea: {
    height: 100,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  updateButton: {
    backgroundColor: "#8B4513",
    height: 60,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  updateText: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
  },

  bottomTab: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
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
    color: "#8B4513",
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
});