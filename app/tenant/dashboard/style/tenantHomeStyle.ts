import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1f2e",
  },
  header: {
    padding: 24,
    paddingBottom: 12,
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
  },
  nameText: {
    fontSize: 14,
    color: "#aaa",
    marginTop: 4,
  },
  orangeCard: {
    backgroundColor: "#ff8201",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardLabel: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 4,
  },
  cardKwh: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  cardCost: {
    color: "#fff",
    fontSize: 16,
    marginTop: 4,
  },
  boltCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  roomText: {
    color: "#fff",
    fontSize: 13,
    textAlign: "right",
    marginTop: 8,
    marginBottom: 12,
  },
  rateBox: {
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 10,
    padding: 10,
  },
  rateText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  periodTabs: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#2a2f3e",
    borderRadius: 12,
    padding: 4,
  },
  periodTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  periodTabActive: {
    backgroundColor: "#ff8201",
  },
  periodTabText: {
    color: "#888",
    fontSize: 14,
    fontWeight: "600",
  },
  periodTabTextActive: {
    color: "#fff",
  },
  overviewCard: {
    backgroundColor: "#2a2f3e",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  overviewTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    color: "#aaa",
    fontSize: 14,
  },
  progressPercent: {
    color: "#ff8201",
    fontSize: 14,
    fontWeight: "700",
  },
  progressBarBg: {
    height: 10,
    backgroundColor: "#3a3f4e",
    borderRadius: 5,
    marginBottom: 8,
  },
  progressBarFill: {
    height: 10,
    backgroundColor: "#ff8201",
    borderRadius: 5,
  },
  progressLimits: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  progressKwh: {
    color: "#fff",
    fontWeight: "700",
  },
  progressLimit: {
    color: "#aaa",
    fontSize: 13,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#1e3a5f",
    borderRadius: 12,
    padding: 14,
  },
  statCardGreen: {
    backgroundColor: "#1e3d2f",
  },
  statLabel: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 6,
  },
  statValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },
  statUnit: {
    color: "#aaa",
    fontSize: 12,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#2a2f3e",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: "#3a3f4e",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  navLabel: {
    color: "#888",
    fontSize: 11,
  },
  navLabelActive: {
    color: "#ff8201",
  },
});
