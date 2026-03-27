import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { styles } from "./style/indexStyle";

const TenantIcon = () => (
  <Svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Circle cx="12" cy="8" r="4" />
    <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </Svg>
);

const LandlordIcon = () => (
  <Svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Rect x="3" y="3" width="7" height="7" rx="1" />
    <Rect x="14" y="3" width="7" height="7" rx="1" />
    <Rect x="3" y="14" width="7" height="7" rx="1" />
    <Rect x="14" y="14" width="7" height="7" rx="1" />
  </Svg>
);

const roles = [
  {
    id: "tenant",
    label: "Tenant",
    description: "Monitor your room's energy usage",
    iconBg: "#ff8201",
    icon: <TenantIcon />,
  },
  {
    id: "landlord",
    label: "Landlord",
    description: "Manage dorms and monitor all rooms",
    iconBg: "#1a2340",
    icon: <LandlordIcon />,
  },
];

export default function WattipidLogin() {
  const [selected, setSelected] = useState<string>("tenant");

  const handleContinue = () => {
    if (selected === "tenant") {
      router.push("./tenant/tenantlog");
    } else {
      router.push("./landlord/landlordlog");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/alogooo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Heading */}
        <Text style={styles.title}>Welcome to Wattipid</Text>
        <Text style={styles.subtitle}>
          Select your account type to continue
        </Text>

        {/* Role Cards */}
        <View style={styles.rolesContainer}>
          {roles.map((role) => {
            const isSelected = selected === role.id;
            return (
              <TouchableOpacity
                key={role.id}
                onPress={() => setSelected(role.id)}
                style={[styles.roleCard, isSelected && styles.roleCardSelected]}
                activeOpacity={0.8}
              >
                <View
                  style={[styles.iconBox, { backgroundColor: role.iconBg }]}
                >
                  {role.icon}
                </View>
                <View style={styles.roleText}>
                  <Text style={styles.roleLabel}>{role.label}</Text>
                  <Text style={styles.roleDescription}>{role.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.continueText}>
            Continue as {selected.charAt(0).toUpperCase() + selected.slice(1)}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
