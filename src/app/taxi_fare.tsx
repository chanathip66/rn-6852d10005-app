import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TAXI_IMG = require("../../assets/icon/taxi.png");

function calculateFare(km: number, trafficMin: number): number {
  let fare = 0;
  let remaining = km;

  if (remaining <= 0) return 0;

  // 1st km flagfall
  fare += 35;
  remaining -= 1;

  const tiers: { limit: number; rate: number }[] = [
    { limit: 9, rate: 6.5 },   // km 2-10
    { limit: 10, rate: 7.0 },  // km 11-20
    { limit: 20, rate: 8.0 },  // km 21-40
    { limit: 20, rate: 8.5 },  // km 41-60
    { limit: 20, rate: 9.0 },  // km 61-80
  ];

  for (const t of tiers) {
    if (remaining <= 0) break;
    const used = Math.min(remaining, t.limit);
    fare += used * t.rate;
    remaining -= used;
  }

  if (remaining > 0) {
    fare += remaining * 10.5;
  }

  fare += Math.max(0, trafficMin) * 3;
  return fare;
}

export default function Calculator() {
  const [distance, setDistance] = useState("");
  const [traffic, setTraffic] = useState("");
  const [fare, setFare] = useState(0);
  const [distanceErr, setDistanceErr] = useState("");
  const [trafficErr, setTrafficErr] = useState("");

  const onCalculate = () => {
    let ok = true;
    setDistanceErr("");
    setTrafficErr("");

    const d = parseFloat(distance);
    const m = parseFloat(traffic);

    if (!distance.trim()) {
      setDistanceErr("กรุณากรอกระยะทาง");
      ok = false;
    } else if (isNaN(d) || d <= 0) {
      setDistanceErr("ระยะทางต้องเป็นตัวเลขมากกว่า 0");
      ok = false;
    }

    if (!traffic.trim()) {
      setTrafficErr("กรุณากรอกเวลารถติด");
      ok = false;
    } else if (isNaN(m) || m < 0) {
      setTrafficErr("เวลารถติดต้องเป็นตัวเลขไม่ติดลบ");
      ok = false;
    }

    if (!ok) {
      setFare(0);
      return;
    }

    setFare(calculateFare(d, m));
  };

  const onReset = () => {
    setDistance("");
    setTraffic("");
    setFare(0);
    setDistanceErr("");
    setTrafficErr("");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Taxi Fare</Text>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Image source={TAXI_IMG} style={styles.taxi} resizeMode="contain" />
          <Text style={styles.title}>คำนวณค่าโดยสารแท็กซี่</Text>

          <Text style={styles.label}>ระยะทาง (กิโลเมตร) 🛣️</Text>
          <TextInput
            style={[styles.input, distanceErr ? styles.inputError : null]}
            placeholder="กรุณากรอกระยะทาง"
            placeholderTextColor="#9A9A9A"
            keyboardType="decimal-pad"
            value={distance}
            onChangeText={(v) => {
              setDistance(v);
              if (distanceErr) setDistanceErr("");
            }}
          />
          {distanceErr ? <Text style={styles.errorText}>{distanceErr}</Text> : null}

          <Text style={styles.label}>เวลารถติด (นาที) ⏰</Text>
          <TextInput
            style={[styles.input, trafficErr ? styles.inputError : null]}
            placeholder="กรุณากรอกเวลารถติด"
            placeholderTextColor="#9A9A9A"
            keyboardType="number-pad"
            value={traffic}
            onChangeText={(v) => {
              setTraffic(v);
              if (trafficErr) setTrafficErr("");
            }}
          />
          {trafficErr ? <Text style={styles.errorText}>{trafficErr}</Text> : null}

          <TouchableOpacity style={styles.primaryBtn} onPress={onCalculate} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>คำนวณค่าโดยสาร</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={onReset} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>ยกเลิก</Text>
          </TouchableOpacity>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>ค่าโดยสารแท็กซี่</Text>
            <Text style={styles.resultValue}>{fare.toFixed(2)}</Text>
            <Text style={styles.resultUnit}>บาท</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4EEF7" },
  header: {
    backgroundColor: "#F5B400",
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { color: "#fff", fontSize: 22, fontWeight: "700" },
  scroll: { padding: 20, paddingBottom: 40 },
  taxi: { width: 220, height: 180, alignSelf: "center", marginTop: 8 },
  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    color: "#222",
    marginTop: 8,
    marginBottom: 20,
  },
  label: { fontSize: 16, fontWeight: "700", color: "#222", marginTop: 10, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#C9C9C9",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#222",
  },
  inputError: { borderColor: "#E53935" },
  errorText: { color: "#E53935", marginTop: 6, fontSize: 13 },
  primaryBtn: {
    backgroundColor: "#F5B400",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  primaryBtnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  secondaryBtn: {
    backgroundColor: "#9A9A9A",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  secondaryBtnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  resultCard: {
    backgroundColor: "#FCE9B6",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginTop: 18,
  },
  resultLabel: { fontSize: 20, color: "#222", marginBottom: 6 },
  resultValue: { fontSize: 44, fontWeight: "800", color: "#E53935" },
  resultUnit: { fontSize: 18, color: "#222", marginTop: 4 },
});
