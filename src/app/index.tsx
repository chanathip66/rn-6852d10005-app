import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

export default function SplashScreen() {
  useEffect(() => {
    const t = setTimeout(() => {
      router.replace("/taxi_fare");
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Image
          source={require("../../assets/icon/taxi.png")}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Taxi Fare Calculator</Text>
        <Text style={styles.subtitle}>คำนวณค่าโดยสารแท็กซี่</Text>
        <ActivityIndicator size="large" color="#F5B400" style={styles.loader} />
      </View>

      <View style={styles.profileCard}>
        <Image
          source={require("../../assets/icon/profile.jpg")}
          style={styles.profileImg}
          resizeMode="cover"
        />
        <Text style={styles.profileLabel}>พัฒนาโดย</Text>
        <Text style={styles.profileName}>6852D10005 ชนาธิป จุ้ยเจิม</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EEF7",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: 220, height: 220, marginBottom: 24 },
  title: { fontSize: 28, fontWeight: "800", color: "#7AC0E2", marginBottom: 8 },
  subtitle: { fontSize: 20, color: "#7AC0E2", marginBottom: 24 },
  loader: { marginTop: 16 },
  profileCard: {
    alignItems: "center",
    paddingBottom: 8,
  },
  profileImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
    backgroundColor: "#eee",
    borderWidth: 1,
    borderColor: "#D0D0D0",
  },
  profileLabel: { fontSize: 13, color: "#666", marginTop: 2 },
  profileName: { fontSize: 13, color: "#222", marginTop: 2 },
});
