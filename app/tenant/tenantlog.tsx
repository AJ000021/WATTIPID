import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./tenantStyle";

export default function TenantLogin() {
  const [tenantId, setTenantId] = useState("");

  const handleLogin = () => {
    if (!tenantId.trim()) {
      alert("Please enter your Tenant ID");
      return;
    }
    router.replace("../tenant/dashboard/tenantHome");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/alogooo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Heading */}
        <Text style={styles.title}>Tenant Login YES</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>

        {/* Tenant ID Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Tenant ID</Text>
          <TextInput
            style={styles.input}
            value={tenantId}
            onChangeText={setTenantId}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Text style={styles.hint}>
            Enter the Tenant ID provided by your landlord
          </Text>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          activeOpacity={0.85}
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* Back */}
        <TouchableOpacity
          onPress={() => router.replace("/")}
          activeOpacity={0.7}
        >
          <Text style={styles.backText}>← Back to role selection</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
