import { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { styles } from "./style/tenantHomeStyle";

// Bottom Nav Icons
const HomeIcon = ({ active }: { active: boolean }) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#ff8201" : "#888"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <Path d="M9 22V12h6v10" />
  </Svg>
);
const AnalyticsIcon = ({ active }: { active: boolean }) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#ff8201" : "#888"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d="M18 20V10M12 20V4M6 20v-6" />
  </Svg>
);
const TipsIcon = ({ active }: { active: boolean }) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#ff8201" : "#888"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6l-1 3H9l-1-3C6.5 13.5 5 11.5 5 9a7 7 0 0 1 7-7z" />
    <Path d="M9 21h6" />
  </Svg>
);
const HistoryIcon = ({ active }: { active: boolean }) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#ff8201" : "#888"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d="M12 8v4l3 3" />
    <Path d="M3.05 11a9 9 0 1 1 .5 4" />
    <Path d="M3 16H7V12" />
  </Svg>
);
const SettingsIcon = ({ active }: { active: boolean }) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#ff8201" : "#888"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Svg>
);

const TABS = ["Home", "Analytics", "Tips", "History", "Settings"];

export default function TenantHome() {
  const [activeTab, setActiveTab] = useState("Home");
  const [activePeriod, setActivePeriod] = useState("Day");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.nameText}>-- --</Text>
        </View>

        {/* Orange Card */}
        <View style={styles.orangeCard}>
          <View style={styles.cardTop}>
            <View>
              <Text style={styles.cardLabel}>Today's Consumption</Text>
              <Text style={styles.cardKwh}>-- kWh</Text>
              <Text style={styles.cardCost}>₱--</Text>
            </View>
            <View style={styles.boltCircle}>
              <Svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
                stroke="white"
                strokeWidth="1"
              >
                <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </Svg>
            </View>
          </View>
          <Text style={styles.roomText}>Room --</Text>
          <View style={styles.rateBox}>
            <Text style={styles.rateText}>Rate: ₱--/kWh</Text>
          </View>
        </View>

        {/* Period Tabs */}
        <View style={styles.periodTabs}>
          {["Day", "Week", "Month"].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodTab,
                activePeriod === period && styles.periodTabActive,
              ]}
              onPress={() => setActivePeriod(period)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.periodTabText,
                  activePeriod === period && styles.periodTabTextActive,
                ]}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Usage Overview */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Usage Overview</Text>

          {/* Progress Bar */}
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Energy Consumption</Text>
            <Text style={styles.progressPercent}>--%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: "0%" }]} />
          </View>
          <View style={styles.progressLimits}>
            <Text style={styles.progressKwh}>-- kWh</Text>
            <Text style={styles.progressLimit}>Limit: -- kWh</Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#4a90d9"
                stroke="#4a90d9"
                strokeWidth="1"
              >
                <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </Svg>
              <Text style={styles.statLabel}>Energy</Text>
              <Text style={styles.statValue}>--</Text>
              <Text style={styles.statUnit}>kWh</Text>
            </View>
            <View style={[styles.statCard, styles.statCardGreen]}>
              <Text style={styles.statLabel}>Cost</Text>
              <Text style={styles.statValue}>₱--</Text>
              <Text style={styles.statUnit}>Total</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={styles.navItem}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.7}
          >
            {tab === "Home" && <HomeIcon active={activeTab === tab} />}
            {tab === "Analytics" && (
              <AnalyticsIcon active={activeTab === tab} />
            )}
            {tab === "Tips" && <TipsIcon active={activeTab === tab} />}
            {tab === "History" && <HistoryIcon active={activeTab === tab} />}
            {tab === "Settings" && <SettingsIcon active={activeTab === tab} />}
            <Text
              style={[
                styles.navLabel,
                activeTab === tab && styles.navLabelActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
