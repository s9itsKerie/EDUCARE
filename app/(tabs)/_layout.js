import { Tabs, usePathname, useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { name: "home", title: "Home", route: "/home" },
    { name: "admission", title: "Admission", route: "/admission" },
    { name: "about", title: "About", route: "/about" },
    { name: "contact", title: "Contact", route: "/contact" },
  ];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: true,
        tabBarStyle: { display: "none" }, // Hide the default tab bar

        // Custom header with logos on left and tabs on right
        header: () => (
          <View
            style={[
              styles.headerContainer,
              {
                backgroundColor: colorScheme === "dark" ? "#000000" : "#fff",
                borderBottomColor: colorScheme === "dark" ? "#333" : "#e0e0e0",
              },
            ]}
          >
            {/* Left side - Logos and Title */}
            <View style={styles.logoContainer}>
              <Image
                source={require("@/assets/images/Naga-City.png")}
                style={styles.nagaCityLogo}
                resizeMode="contain"
              />
              <Image
                source={require("@/assets/images/EDUCARE-Program.png")}
                style={styles.educareProgramLogo}
                resizeMode="contain"
              />
              <Image
                source={require("@/assets/images/SEED-Logo.png")}
                style={styles.seedLogo}
                resizeMode="contain"
              />
              <View style={styles.titleContainer}>
                <Text
                  style={[
                    styles.logoTitle,
                    {
                      color: Colors[colorScheme ?? "light"].text,
                    },
                  ]}
                >
                  EDUCARE Service Program
                </Text>
                <Text
                  style={[
                    styles.logoSubtitle,
                    {
                      color: Colors[colorScheme ?? "light"].tint,
                    },
                  ]}
                >
                  NAGA EARLY EDUCATION AND DEVELOPMENT
                </Text>
              </View>
            </View>

            {/* Right side - Navigation Tabs */}
            <View style={styles.tabsContainer}>
              {tabs.map((tab) => {
                const isActive =
                  pathname === tab.route || pathname.includes(`/${tab.name}`);
                return (
                  <TouchableOpacity
                    key={tab.name}
                    onPress={() => router.push(tab.route)}
                    style={styles.tabButton}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        {
                          color: isActive
                            ? Colors[colorScheme ?? "light"].tint
                            : Colors[colorScheme ?? "light"].text,
                          fontWeight: isActive ? "600" : "400",
                        },
                      ]}
                    >
                      {tab.title}
                    </Text>
                    {isActive && (
                      <View
                        style={[
                          styles.activeIndicator,
                          {
                            backgroundColor:
                              Colors[colorScheme ?? "light"].tint,
                          },
                        ]}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="admission"
        options={{
          title: "Admission",
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: "Contact",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 8,
    paddingBottom: 6,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  titleContainer: {
    alignItems: "flex-start",
    justifyContent: "center",
    marginLeft: -5,
  },
  logoTitle: {
    fontSize: 14,
    fontWeight: "400",
    fontFamily: "Times New Roman",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  logoSubtitle: {
    fontSize: 16.5,
    fontWeight: "600",
    fontFamily: "Times New Roman",
    letterSpacing: 0.8,
    color: "#1E90FF",
  },
  nagaCityLogo: {
    width: 110,
    height: 110,
    marginRight: -17,
  },
  educareProgramLogo: {
    width: 115,
    height: 115,
    marginRight: -25,
  },
  seedLogo: {
    width: 115,
    height: 115,
    marginRight: 10,
  },
  tabsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 30,
    paddingRight: 100,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    position: "relative",
  },
  tabText: {
    fontSize: 15,
    fontFamily: "Times New Roman",
    letterSpacing: 0.3,
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    borderRadius: 1.5,
  },
});
