import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Linking, ScrollView, StyleSheet } from "react-native";

export default function ContactScreen() {
  const handleEmailPress = () => {
    Linking.openURL("mailto:info@educare.edu");
  };

  const handlePhonePress = () => {
    Linking.openURL("tel:+1234567890");
  };

  const handleWebsitePress = () => {
    Linking.openURL("https://www.educare.edu");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Contact Us</ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="subtitle">Get in Touch</ThemedText>
          <ThemedText>
            We&apos;re here to help! Reach out to us for any questions about
            admission, programs, or general inquiries.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Contact Information</ThemedText>
        </ThemedView>

        {/* Email Section */}
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">📧 Email</ThemedText>
          <ThemedText>info@educare.edu</ThemedText>
        </ThemedView>

        {/* Address Section */}
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">📍 Address</ThemedText>
          <ThemedText>123 Education Street</ThemedText>
          <ThemedText>Learning City, LC 12345</ThemedText>
          <ThemedText>United States</ThemedText>
          <ThemedText type="defaultSemiBold">📍 Address</ThemedText>
          <ThemedText>123 Education Street</ThemedText>
          <ThemedText>Learning City, LC 12345</ThemedText>
          <ThemedText>United States</ThemedText>
          <ThemedText type="defaultSemiBold">📍 Address</ThemedText>
          <ThemedText>123 Education Street</ThemedText>
          <ThemedText>Learning City, LC 12345</ThemedText>
          <ThemedText>United States</ThemedText>
          <ThemedText type="defaultSemiBold">📍 Address</ThemedText>
          <ThemedText>123 Education Street</ThemedText>
          <ThemedText>Learning City, LC 12345</ThemedText>
          <ThemedText>United States</ThemedText>
        </ThemedView>

        {/* Office Hours Section */}
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">🕒 Office Hours</ThemedText>
          <ThemedText>Monday - Friday: 8:00 AM - 5:00 PM</ThemedText>
          <ThemedText>Saturday: 9:00 AM - 2:00 PM</ThemedText>
          <ThemedText>Sunday: Closed</ThemedText>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  sectionContainer: {
    marginBottom: 20,
    gap: 8,
  },
  contactItem: {
    marginVertical: 4,
  },
  link: {
    color: "#007AFF",
    textDecorationLine: "underline",
  },
});
