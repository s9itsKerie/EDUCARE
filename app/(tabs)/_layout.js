import { Tabs } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: true, // Changed to true to show header
        // tabBarShowLabel: false, // Hide labels if you want icon-only tabs
        tabBarIcon: () => null,
        tabBarStyle: {
          position: "absolute",
          top: 37, //Adjust this value to center with your logo/text area
          right: 40, // pushes tabs to the right side
          left: "auto",
          width: "auto",
          backgroundColor: "transparent",
          elevation: 0,
          borderTopWidth: 0,
          borderBottomWidth: 0,
          paddingRight: 20,
          flexDirection: "row",
        },
        tabBarItemStyle: {
          paddingHorizontal: 0,
          width: "auto",
          minWidth: "auto",
        },
        tabBarLabelStyle: {
          fontSize: 13,
          marginHorizontal: 0,
          width: "auto",
        },

        // Header with logo
        header: () => (
          <View
            style={[
              styles.headerContainer,
              {
                backgroundColor: colorScheme === "dark" ? "#000000ff" : "#fff",
                borderBottomColor: colorScheme === "dark" ? "#333" : "#e0e0e0",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 5,
              },
            ]}
          >
            <View style={styles.logoContainer}>
              {/* Three logos in a row */}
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
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  titleContainer: {
    alignItems: "flex-center",
    justifyContent: "center",
  },
  logoTitle: {
    fontSize: 14,
    fontWeight: "regular",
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
    marginRight: -25.1,
  },
  seedLogo: {
    width: 115,
    height: 115,
  },
});
