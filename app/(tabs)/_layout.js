import { Colors } from "@/constants/theme";
import { ScrollProvider } from "@/contexts/ScrollContext";
import { Tabs, usePathname, useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TabLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const [showAboutMenu, setShowAboutMenu] = useState(false);
  const [showAdmissionMenu, setShowAdmissionMenu] = useState(false);
  const [showContactMenu, setShowContactMenu] = useState(false);

  const tabs = [
    { name: "home", title: "Home", route: "/home" },
    { name: "admission", title: "Admission", route: "/admission" },
    { name: "about", title: "About", route: "/about" },
    { name: "contact", title: "Contact", route: "/contact" },
  ];

  return (
    <ScrollProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.light.tint,
          headerShown: true,
          tabBarStyle: { display: "none" }, // Hide the default tab bar

          // Custom header with logos on left and tabs on right
          header: () => (
            <View
              style={[
                styles.headerContainer,
                {
                  backgroundColor: "#fff",
                  borderBottomColor: "#e0e0e0",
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
                        color: Colors.light.text,
                      },
                    ]}
                  >
                    EDUCARE Service Program
                  </Text>
                  <Text
                    style={[
                      styles.logoSubtitle,
                      {
                        color: "#2155DF",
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

                  const isAbout = tab.name === "about";
                  const isAdmission = tab.name === "admission";
                  const isContact = tab.name === "contact";

                  return (
                    <View
                      key={tab.name}
                      onMouseEnter={() => {
                        if (tab.name === "about") setShowAboutMenu(true);
                        if (tab.name === "admission")
                          setShowAdmissionMenu(true);
                        if (tab.name === "contact") setShowContactMenu(true);
                      }}
                      onMouseLeave={() => {
                        if (tab.name === "about") setShowAboutMenu(false);
                        if (tab.name === "admission")
                          setShowAdmissionMenu(false);
                        if (tab.name === "contact") setShowContactMenu(false);
                      }}
                      style={{ position: "relative" }}
                    >
                      <TouchableOpacity
                        onPress={() => router.push(tab.route)}
                        style={styles.tabButton}
                      >
                        <Text
                          style={[
                            styles.tabText,
                            {
                              color: isActive ? "#2155DF" : Colors.light.text,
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
                              { backgroundColor: "#2155DF" },
                            ]}
                          />
                        )}
                      </TouchableOpacity>

                      {/* 👇 Place your dropdown menus right below this */}
                      {isAbout && showAboutMenu && (
                        <View style={styles.dropdownMenu}>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/about",
                                params: { section: "mission" },
                              });
                              setShowAboutMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Mission</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/about",
                                params: { section: "vision" },
                              });
                              setShowAboutMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Vision</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/about",
                                params: { section: "values" },
                              });
                              setShowAboutMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Values</Text>
                          </TouchableOpacity>
                        </View>
                      )}

                      {isAdmission && showAdmissionMenu && (
                        <View style={styles.dropdownMenu}>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/admission",
                                params: { section: "requirements" },
                              });
                              setShowAdmissionMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>
                              Requirements
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/admission",
                                params: { section: "process" },
                              });
                              setShowAdmissionMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Process</Text>
                          </TouchableOpacity>
                        </View>
                      )}

                      {isContact && showContactMenu && (
                        <View style={styles.dropdownMenu}>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/contact",
                                params: { section: "email" },
                              });
                              setShowContactMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Email</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/contact",
                                params: { section: "address" },
                              });
                              setShowContactMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>Address</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              router.push({
                                pathname: "/contact",
                                params: { section: "officehours" },
                              });
                              setShowContactMenu(false);
                            }}
                            style={styles.dropdownItem}
                          >
                            <Text style={styles.dropdownText}>
                              Office Hours
                            </Text>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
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
    </ScrollProvider>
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
    fontFamily: "Helvetica",
    fontWeight: 400,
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
  dropdownMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "#fff",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999,
  },
  dropdownItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  dropdownText: {
    fontSize: 14,
    color: "#2155DF",
    fontFamily: "Helvetica",
  },
});
