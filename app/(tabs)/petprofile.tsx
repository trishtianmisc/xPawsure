import React, {
  useEffect,
  useState,
} from "react";

import dayjs from "dayjs";

import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Feather,
  Ionicons,
} from "@expo/vector-icons";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import {
  doc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../../firebaseconfig";

export default function PetProfileScreen() {
  const params = useLocalSearchParams();

  const petId = Array.isArray(params.petId)
    ? params.petId[0]
    : params.petId;

  const userId = Array.isArray(params.userId)
    ? params.userId[0]
    : params.userId;

  const [pet, setPet] = useState<any>(null);

  useEffect(() => {
    if (!petId) return;

    const petRef = doc(db, "pets", petId);

    const unsubscribe = onSnapshot(petRef, (petSnap) => {
      if (petSnap.exists()) {
        setPet({
          id: petSnap.id,
          ...petSnap.data(),
        });
      }
    });

    return () => unsubscribe();
  }, [petId]);

  if (!pet) {
    return null;
  }

  const calculatedAge = pet.dob
    ? dayjs().diff(dayjs(pet.dob), "year")
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        <View style={styles.topSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.replace({
                pathname: "./mypets",
                params: {
                  userId,
                },
              })
            }
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color="#3B2416"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.qrButton}>
            <Ionicons
              name="qr-code-outline"
              size={24}
              color="#8B4513"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <View style={styles.petImageWrapper}>
            {pet.imageUrl ? (
              <Image
                source={{ uri: pet.imageUrl }}
                style={styles.petImage}
              />
            ) : (
              <Ionicons
                name="paw"
                size={45}
                color="#8B4513"
              />
            )}

            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                router.push({
                  pathname: "./editpet",
                  params: {
                    petId,
                    userId,
                  },
                })
              }
            >
              <Feather
                name="edit-2"
                size={14}
                color="#8B4513"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.petInfo}>
            <Text style={styles.petName}>
              {pet.petName}
            </Text>

            <Text style={styles.petBreed}>
              {pet.breed}
            </Text>
          </View>

          <TouchableOpacity style={styles.scanButtonAbove}>
            <Ionicons
              name="scan-outline"
              size={16}
              color="#FFF"
            />

            <Text style={styles.scanButtonText}>
              Scan Skin
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>
              🐶 Age
            </Text>

            <Text style={styles.infoValue}>
              {calculatedAge !== null
                ? `${calculatedAge} years old`
                : "N/A"}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>
              ⚖️ Weight
            </Text>

            <Text style={styles.infoValue}>
              {pet.weight || "N/A"} kg
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>
              🎨 Color
            </Text>

            <Text style={styles.infoValue}>
              {pet.color || "N/A"}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>
              💉 Microchip
            </Text>

            <Text style={styles.infoValue}>
              {pet.microchip || "N/A"}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Vaccination Records
        </Text>

        <View style={styles.vaccineCardGreen}>
          <View>
            <Text style={styles.vaccineTitle}>
              Rabies
            </Text>

            <Text style={styles.vaccineDate}>
              Sep 15, 2025 - Due: Sep 15, 2026
            </Text>
          </View>

          <Text style={styles.statusGreen}>
            Up to date
          </Text>
        </View>

        <View style={styles.vaccineCardGreen}>
          <View>
            <Text style={styles.vaccineTitle}>
              DHPP
            </Text>

            <Text style={styles.vaccineDate}>
              Sep 15, 2025 - Due: Sep 15, 2026
            </Text>
          </View>

          <Text style={styles.statusGreen}>
            Up to date
          </Text>
        </View>

        <View style={styles.vaccineCardRed}>
          <View>
            <Text style={styles.vaccineTitle}>
              Bordetella
            </Text>

            <Text style={styles.vaccineDate}>
              Feb 20, 2025 - Due: Feb 20, 2026
            </Text>
          </View>

          <Text style={styles.statusRed}>
            Overdue
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Medical Notes
        </Text>

        <View style={styles.medicalAlert}>
          <Text style={styles.alertTitle}>
            Allergies
          </Text>

          <Text style={styles.alertText}>
            {pet.allergies || "No allergies noted"}
          </Text>
        </View>

        <View style={styles.medicalNotes}>
          <Text style={styles.notesText}>
            {pet.medicalNotes || "No medical notes"}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Screening History
        </Text>

        <View style={styles.screeningCard}>
          <View style={styles.screeningImage} />

          <View>
            <Text style={styles.screeningTitle}>
              Allergic Dermatitis
            </Text>

            <Text style={styles.screeningDate}>
              Mar 30
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomTab}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            router.push({
              pathname: "./home",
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
            name="paw-outline"
            size={24}
            color="#000"
          />

          <Text style={styles.tabText}>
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

  topSection: {
    height: 160,
    backgroundColor: "#F4D9B5",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
    paddingTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  backButton: {
    marginTop: 10,
  },

  qrButton: {
    width: 45,
    height: 45,
    borderRadius: 999,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },

  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: -35,
  },

  petImageWrapper: {
    width: 75,
    height: 75,
    borderRadius: 16,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#EEE",
    overflow: "hidden",
  },

  petImage: {
    width: "100%",
    height: "100%",
  },

  editButton: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },

  petInfo: {
    flex: 1,
    marginLeft: 15,
  },

  petName: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2D1B12",
  },

  petBreed: {
    fontSize: 17,
    color: "#5E5148",
    marginTop: 2,
  },

  scanButtonAbove: {
    backgroundColor: "#8B4513",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  scanButtonText: {
    color: "#FFF",
    marginLeft: 6,
    fontWeight: "700",
  },

  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 25,
  },

  infoCard: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 14,
    marginBottom: 12,
  },

  infoLabel: {
    fontSize: 13,
    color: "#8A817C",
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D1B12",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2D1B12",
    paddingHorizontal: 20,
    marginTop: 22,
    marginBottom: 14,
  },

  vaccineCardGreen: {
    backgroundColor: "#D7F5D2",
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  vaccineCardRed: {
    backgroundColor: "#F9D9D9",
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  vaccineTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D1B12",
  },

  vaccineDate: {
    marginTop: 4,
    color: "#5E5148",
    fontSize: 13,
  },

  statusGreen: {
    color: "#2BA84A",
    fontWeight: "700",
  },

  statusRed: {
    color: "#E54848",
    fontWeight: "700",
  },

  medicalAlert: {
    backgroundColor: "#F8DADA",
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 16,
  },

  alertTitle: {
    color: "#D44343",
    fontWeight: "700",
    marginBottom: 5,
  },

  alertText: {
    color: "#6E4B4B",
  },

  medicalNotes: {
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 16,
    marginTop: 12,
  },

  notesText: {
    color: "#777",
    lineHeight: 22,
  },

  screeningCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 14,
    marginBottom: 40,
  },

  screeningImage: {
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: "#DDD",
    marginRight: 14,
  },

  screeningTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D1B12",
  },

  screeningDate: {
    color: "#777",
    marginTop: 2,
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