import { router } from "expo-router";
import React, { useEffect, useState } from "react";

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
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { useFocusEffect } from "@react-navigation/native";

import { auth, db } from "../../firebaseconfig";
import { onAuthStateChanged } from "firebase/auth";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

export default function HomeScreen() {
  const [userId, setUserId] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [pets, setPets] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
        setFirstName("");
        setPets([]);
        router.replace("/");
      }
    });

    return unsubscribe;
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      setFirstName("");
      setPets([]);

      if (!userId) return;

      const fetchUser = async () => {
        try {
          const userRef = doc(db, "users", userId);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            setFirstName(userData.firstName || "");
          }
        } catch (error) {
          console.log(error);
        }
      };

      const fetchPets = async () => {
        try {
         const petsQuery = query(
  collection(db, "pets"),
  where("ownerId", "==", userId),
  where("isDeleted", "==", false)
);
          const querySnapshot = await getDocs(petsQuery);

          const petsData: any[] = [];

          querySnapshot.forEach((doc) => {
            petsData.push({
              id: doc.id,
              ...doc.data(),
            });
          });

          setPets(petsData);
        } catch (error) {
          console.log(error);
        }
      };

      fetchUser();
      fetchPets();
    }, [userId])
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>
            Welcome Back{"\n"}
            {firstName}!
          </Text>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="square-outline" size={22} color="#7B3F1D" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() =>
                router.push({
                  pathname: "./ownerprofile",
                  params: {
                    userId,
                  },
                })
              }
            >
              <Ionicons name="person-outline" size={22} color="#7B3F1D" />
            </TouchableOpacity>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
          <View style={[styles.circle, styles.circle3]} />
          <View style={[styles.circle, styles.circle4]} />

          <Text style={styles.heroTitle}>Pet Skin Health Check</Text>

          <Text style={styles.heroSubtitle}>
            Quick AI-powered screening for{"\n"}
            your pet's skin conditions
          </Text>

          <TouchableOpacity style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Start Screening</Text>
          </TouchableOpacity>
        </View>

        {/* FEATURES */}
        <View style={styles.featuresRow}>
          <TouchableOpacity style={styles.featureItem}>
            <View style={styles.featureIconBox}>
              <Feather name="camera" size={24} color="#3B2416" />
            </View>

            <Text style={styles.featureText}>Scan Skin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureItem}
            onPress={() =>
              router.push({
                pathname: "./registerpet",
                params: {
                  userId,
                },
              })
            }
          >
            <View style={styles.featureIconBox}>
              <Ionicons name="paw-outline" size={24} color="#3B2416" />
            </View>

            <Text style={styles.featureText}>Add Pet</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureItem}>
            <View style={styles.featureIconBox}>
              <MaterialCommunityIcons
                name="qrcode"
                size={24}
                color="#3B2416"
              />
            </View>

            <Text style={styles.featureText}>QR Code</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureItem}>
            <View style={styles.featureIconBox}>
              <FontAwesome5 name="stethoscope" size={20} color="#3B2416" />
            </View>

            <Text style={styles.featureText}>Find Vet</Text>
          </TouchableOpacity>
        </View>

        {/* MY PETS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Pets</Text>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "./mypets",
                params: {
                  userId,
                },
              })
            }
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {pets.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyCircle}>
              <Ionicons name="paw" size={28} color="#5C3215" />
            </View>

            <Text style={styles.emptyText}>
              Register your first pet to get started
            </Text>
          </View>
        ) : (
          pets.map((pet) => (
            <TouchableOpacity
              key={pet.id}
              style={styles.petCard}
              onPress={() =>
                router.push({
                  pathname: "./petprofile",
                  params: {
                    petId: pet.id,
                    userId,
                  },
                })
              }
            >
              <View style={styles.petImageContainer}>
                {pet.imageUrl ? (
                  <Image source={{ uri: pet.imageUrl }} style={styles.petImage} />
                ) : (
                  <Ionicons name="paw" size={28} color="#8B4513" />
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.petName}>{pet.petName}</Text>
                <Text style={styles.petBreed}>{pet.breed}</Text>
              </View>

              <Ionicons name="chevron-forward" size={22} color="#2D1B12" />
            </TouchableOpacity>
          ))
        )}

        {/* RECENT SCREENINGS */}
        <Text style={styles.sectionRecent}>Recent Screenings</Text>

        <TouchableOpacity style={styles.screeningCard}>
          <View style={styles.skinPreview} />

          <View>
            <Text style={styles.screeningTitle}>Allergic Dermatitis</Text>
            <Text style={styles.screeningSubtitle}>Max | Mar 30</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* BOTTOM TAB */}
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home-outline" size={24} color="#000" />
          <Text style={styles.activeTabText}>Home</Text>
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
          <Ionicons name="person-outline" size={24} color="#000" />

          <Text style={styles.tabText}>Profile</Text>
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 20,
  },

  welcomeText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2D1B12",
  },

  headerIcons: {
    flexDirection: "row",
  },

  iconButton: {
    marginLeft: 12,
  },

  heroCard: {
    backgroundColor: "#9A542D",
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 24,
    padding: 22,
    overflow: "hidden",
  },

  circle: {
    position: "absolute",
    backgroundColor: "rgba(255,180,100,0.35)",
    borderRadius: 999,
  },

  circle1: {
    width: 80,
    height: 80,
    right: -10,
    top: -10,
  },

  circle2: {
    width: 60,
    height: 60,
    right: 20,
    bottom: 15,
  },

  circle3: {
    width: 55,
    height: 55,
    left: -10,
    top: -10,
  },

  circle4: {
    width: 45,
    height: 45,
    right: 60,
    top: 60,
  },

  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2A1208",
    marginBottom: 10,
  },

  heroSubtitle: {
    fontSize: 18,
    color: "#3D2417",
    lineHeight: 28,
    marginBottom: 22,
  },

  heroButton: {
    backgroundColor: "#4D1606",
    alignSelf: "flex-start",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },

  heroButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 28,
  },

  featureItem: {
    alignItems: "center",
  },

  featureIconBox: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: "#E8D2BF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  featureText: {
    fontSize: 14,
    color: "#2D1B12",
    fontWeight: "500",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2D1B12",
  },

  sectionRecent: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2D1B12",
    marginLeft: 22,
    marginTop: 15,
  },

  seeAll: {
    color: "#5A4A42",
    fontSize: 15,
  },

  emptyCard: {
    height: 220,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#D4B79B",
    borderRadius: 18,
    marginHorizontal: 20,
    marginTop: 15,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FBF4ED",
  },

  emptyCircle: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: "#F5D9AA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  emptyText: {
    fontSize: 16,
    color: "#5E5148",
  },

  screeningCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 14,
  },

  skinPreview: {
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: "#DDD",
    marginRight: 14,
  },

  screeningTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2D1B12",
  },

  screeningSubtitle: {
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

  petCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 14,
  },

  petImageContainer: {
    width: 58,
    height: 58,
    borderRadius: 14,
    backgroundColor: "#F1F1F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    overflow: "hidden",
  },

  petImage: {
    width: "100%",
    height: "100%",
  },

  petName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D1B12",
  },

  petBreed: {
    fontSize: 15,
    color: "#5E5148",
    marginTop: 2,
  },
});