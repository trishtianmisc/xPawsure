import React, { useState } from "react";
import {
    Image,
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

import DateTimePicker from "react-native-ui-datepicker";

import dayjs from "dayjs";

import Modal from "react-native-modal";

import * as ImagePicker from "expo-image-picker";

import { router, useLocalSearchParams } from "expo-router";

import {
    addDoc,
    collection,
} from "firebase/firestore";

import { db } from "../../firebaseconfig";

export default function RegisterPetScreen() {

  const params = useLocalSearchParams();

  const userId = Array.isArray(params.userId)
    ? params.userId[0]
    : params.userId;

  const [petName, setPetName] = useState("");
  const [color, setColor] = useState("");
  const [gender, setGender] = useState("");
  const [breed, setBreed] = useState("");

  const [dob, setDob] = useState(dayjs());

  const [showDatePicker, setShowDatePicker] = useState(false);

  const [weight, setWeight] = useState("");
  const [microchip, setMicrochip] = useState("");
  const [markings, setMarkings] = useState("");
  const [allergies, setAllergies] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");

  const [petImage, setPetImage] = useState("");

  const pickImage = async () => {

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });

    if (!result.canceled) {

      setPetImage(result.assets[0].uri);

    }
  };

  const handleRegisterPet = async () => {

    try {

      if (!userId) {
        alert("User not found");
        return;
      }

      await addDoc(collection(db, "pets"), {

        ownerId: userId,

        petName,
        color,
        gender,
        breed,

        dob: dob.format("YYYY-MM-DD"),
isDeleted: false,
        weight,
        microchip,
        markings,
        allergies,
        medicalNotes,

        imageUrl: petImage,

        createdAt: new Date(),

      });

      alert("Pet Registered!");

router.replace({
  pathname: "/home",
  params: {
    userId,
  },
});

    } catch (error) {

      console.log(error);

      alert("Error registering pet");

    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 130,
        }}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() => router.replace({
  pathname: "./home",
  params: {
    userId,
  },
})}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#2D1B12"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Register Pet
          </Text>

        </View>

        {/* PHOTO */}
        <TouchableOpacity
          style={styles.photoBox}
          onPress={pickImage}
        >

          {petImage ? (

            <Image
              source={{ uri: petImage }}
              style={styles.petPreview}
            />

          ) : (

            <>
              <Feather
                name="camera"
                size={28}
                color="#8A817C"
              />

              <Text style={styles.photoText}>
                Add Photo
              </Text>
            </>

          )}

        </TouchableOpacity>

        {/* PET NAME */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Pet Name *
          </Text>

          <TextInput
            style={styles.input}
            value={petName}
            onChangeText={setPetName}
            placeholder="Enter pet name"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* COLOR + GENDER */}
        <View style={styles.row}>

          <View style={styles.halfInput}>

            <Text style={styles.label}>
              Color *
            </Text>

            <TextInput
              style={styles.input}
              value={color}
              onChangeText={setColor}
              placeholder="Color"
              placeholderTextColor="#B8B0AA"
            />

          </View>

          <View style={styles.halfInput}>

            <Text style={styles.label}>
              Gender
            </Text>

            <TextInput
              style={styles.input}
              value={gender}
              onChangeText={setGender}
              placeholder="Gender"
              placeholderTextColor="#B8B0AA"
            />

          </View>

        </View>

        {/* BREED */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Breed *
          </Text>

          <TextInput
            style={styles.input}
            value={breed}
            onChangeText={setBreed}
            placeholder="Enter breed"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* DOB + WEIGHT */}
        <View style={styles.row}>

          {/* DATE OF BIRTH */}
          <View style={[styles.halfInput, { flex: 1.3 }]}>

            <Text style={styles.label}>
              Date of Birth
            </Text>

            <TouchableOpacity
              style={styles.dateContainer}
              onPress={() => setShowDatePicker(true)}
            >

              <Text style={styles.dateText}>
                {dob.format("MMMM DD, YYYY")}
              </Text>

              <Ionicons
                name="calendar-outline"
                size={18}
                color="#8B4513"
              />

            </TouchableOpacity>

          </View>

          {/* WEIGHT */}
          <View style={[styles.halfInput, { flex: 1 }]}>

            <Text style={styles.label}>
              Weight(kg)
            </Text>

            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#B8B0AA"
            />

          </View>

        </View>

        {/* MICROCHIP */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Microchip ID
          </Text>

          <TextInput
            style={styles.input}
            value={microchip}
            onChangeText={setMicrochip}
            placeholder="Enter microchip ID"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* MARKINGS */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Markings
          </Text>

          <TextInput
            style={styles.textArea}
            value={markings}
            onChangeText={setMarkings}
            multiline
            placeholder="Enter markings"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* ALLERGIES */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Allergies
          </Text>

          <TextInput
            style={styles.input}
            value={allergies}
            onChangeText={setAllergies}
            placeholder="Enter allergies"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* MEDICAL NOTES */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Medical Notes
          </Text>

          <TextInput
            style={styles.textArea}
            value={medicalNotes}
            onChangeText={setMedicalNotes}
            multiline
            placeholder="Enter medical notes"
            placeholderTextColor="#B8B0AA"
          />

        </View>

        {/* REGISTER BUTTON */}
        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegisterPet}
        >

          <Text style={styles.registerButtonText}>
            Register Pet
          </Text>

        </TouchableOpacity>

      </ScrollView>

      {/* CALENDAR MODAL */}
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
 {/* BOTTOM TAB */}
            <View style={styles.bottomTab}>
      
              <TouchableOpacity style={styles.tabItem}>
                <Ionicons name="home-outline" size={24} color="#000" />
                <Text style={styles.activeTabText}>Home</Text>
              </TouchableOpacity>
      
              <TouchableOpacity style={styles.tabItem} 
        onPress={() => router.push({
            pathname: "./mypets",
            params: {
              userId,
            },
          })}>
                <Ionicons name="paw-outline" size={24} color="#000" />
                <Text style={styles.tabText}>My Pets</Text>
              </TouchableOpacity>
      
              <TouchableOpacity style={styles.scanButton}>
                <Ionicons name="scan-outline" size={32} color="#7B3F1D" />
              </TouchableOpacity>
      
              <TouchableOpacity style={styles.tabItem}>
                <Ionicons name="calendar-outline" size={24} color="#000" />
                <Text style={styles.tabText}>Bookings</Text>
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
    backgroundColor: "#FAF8F6",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2D1B12",
    marginLeft: 10,
  },

  photoBox: {
    width: 120,
    height: 90,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#D4B79B",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 25,
    overflow: "hidden",
    backgroundColor: "#FFF",
  },

  petPreview: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },

  photoText: {
    marginTop: 6,
    color: "#8A817C",
    fontSize: 12,
  },

  inputGroup: {
    paddingHorizontal: 20,
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3B2416",
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E4DDD7",
    borderRadius: 14,
    paddingHorizontal: 15,
    fontSize: 15,
  },

  row: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
  },

  halfInput: {
    flex: 1,
    marginBottom: 18,
  },

  dateContainer: {
    height: 52,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E4DDD7",
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dateText: {
    fontSize: 15,
    color: "#2D1B12",
  },

  textArea: {
    height: 90,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E4DDD7",
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingTop: 15,
    textAlignVertical: "top",
    fontSize: 15,
  },

  registerButton: {
    height: 58,
    backgroundColor: "#8B4513",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 10,
  },

  registerButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  calendarModal: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 15,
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