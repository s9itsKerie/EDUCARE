import { Tabs } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true, // Changed to true to show header
        tabBarButton: HapticTab,
        tabBarPosition: 'top',
        // Header with logo
        header: () => (
          <View style={[styles.headerContainer, {
            backgroundColor: colorScheme === 'dark' ? '#000' : '#fff',
            borderBottomColor: colorScheme === 'dark' ? '#333' : '#e0e0e0'
          }]}>
            <View style={styles.logoContainer}>
              <Image 
                source={require('@/assets/images/SEED-Logo.png')} 
                style={styles.logo}
                resizeMode="contain"
              />
              <View style={styles.titleContainer}>
                <Text style={[styles.logoTitle, {
                  color: Colors[colorScheme ?? 'light'].text,
                  fontFamily: Fonts.rounded
                }]}>
                  EDUCARE
                </Text>
                <Text style={[styles.logoSubtitle, {
                  color: Colors[colorScheme ?? 'light'].tint
                }]}>
                  Growing Minds
                </Text>
              </View>
            </View>
          </View>
        ),
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="admission"
        options={{
          title: 'Admission',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 50,
    paddingBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  titleContainer: {
    alignItems: 'flex-start',
  },
  logoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: -2,
    letterSpacing: 0.5,
  },
  logo: {
    width: 50,
    height: 50,
  },
});