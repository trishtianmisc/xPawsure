import React, {
  useCallback,
  useState,
} from "react";

import {
  Alert,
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

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import { useFocusEffect } from "@react-navigation/native";

import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

import { db } from "../../firebaseconfig";

export default function MyPetsScreen() {
  const params = useLocalSearchParams();

  const userId = Array.isArray(params.userId)
    ? params.userId[0]
    : params.userId;

  const [pets, setPets] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;

      const petsQuery = query(
        collection(db, "pets"),
        where("ownerId", "==", userId),
        where("isDeleted", "==", false)
      );

      const unsubscribe = onSnapshot(
        petsQuery,
        (querySnapshot) => {
          const petsData: any[] = [];

          querySnapshot.forEach((doc) => {
            petsData.push({
              id: doc.id,
              ...doc.data(),
            });
          });

          setPets(petsData);
        },
        (error) => {
          console.log(error);
        }
      );

      return () => unsubscribe();
    }, [userId])
  );

  const filteredPets = pets.filter((pet) =>
    pet.petName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleDeletePet = (petId: string) => {
    Alert.alert(
      "Delete Pet",
      "Are you sure you want to delete this pet?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await updateDoc(doc(db, "pets", petId), {
                isDeleted: true,
                deletedAt: new Date(),
              });
            } catch (error) {
              console.log(error);
              alert("Failed to delete pet");
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
        }}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            My Pets
          </Text>

          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.deletedButton}
              onPress={() =>
                router.push({
                  pathname: "./deletedpets",
                  params: {
                    userId,
                  },
                })
              }
            >
              <Text style={styles.deletedButtonText}>
                Deleted
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() =>
                router.push({
                  pathname: "./registerpet",
                  params: {
                    userId,
                  },
                })
              }
            >
              <Text style={styles.addButtonText}>
                + Add pet
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#B8B0AA"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity style={styles.filterButton}>
            <Feather
              name="sliders"
              size={22}
              color="#8B4513"
            />
          </TouchableOpacity>
        </View>

        {filteredPets.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="paw-outline"
              size={60}
              color="#C7B6A7"
            />

            <Text style={styles.emptyText}>
              No pets found
            </Text>
          </View>
        ) : (
          filteredPets.map((pet) => (
            <View
              key={pet.id}
              style={styles.petCard}
            >
              <TouchableOpacity
                style={styles.petInfoRow}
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
                    <Image
                      source={{ uri: pet.imageUrl }}
                      style={styles.petImage}
                    />
                  ) : (
                    <Ionicons
                      name="paw"
                      size={28}
                      color="#8B4513"
                    />
                  )}
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.petName}>
                    {pet.petName}
                  </Text>

                  <Text style={styles.petBreed}>
                    {pet.breed}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={24}
                  color="#2D1B12"
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleDeletePet(pet.id)}
                style={styles.deleteButton}
              >
                <Ionicons
                  name="trash-outline"
                  size={24}
                  color="#B00020"
                />
              </TouchableOpacity>
            </View>
          ))
        )}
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

        <TouchableOpacity style={styles.tabItem}>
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
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },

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
    marginBottom: 20,
  },

  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2D1B12",
  },

  addButton: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },

  addButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 14,
  },

  deletedButton: {
    backgroundColor: "#EFE5DC",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },

  deletedButtonText: {
    color: "#8B4513",
    fontWeight: "700",
    fontSize: 14,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  searchContainer: {
    flex: 1,
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DDD",
    justifyContent: "center",
    paddingHorizontal: 15,
  },

  searchInput: {
    fontSize: 15,
    color: "#2D1B12",
  },

  filterButton: {
    marginLeft: 12,
  },

  petCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    marginBottom: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD",
    padding: 14,
  },

  petInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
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
    fontSize: 28,
    fontWeight: "700",
    color: "#2D1B12",
  },

  petBreed: {
    fontSize: 16,
    color: "#5E5148",
    marginTop: 2,
  },

  emptyContainer: {
    marginTop: 100,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    marginTop: 15,
    fontSize: 18,
    color: "#8A817C",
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