import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function ContactScreen() {
  const { section } = useLocalSearchParams();
  const scrollViewRef = useRef(null);

  // Refs for specific sections
  const seeddivisionofficepersonnelRef = useRef(null);
  const barangayeducarecenterandteacherRef = useRef(null);
  const officehoursRef = useRef(null);

  useEffect(() => {
    if (section && scrollViewRef.current) {
      let targetRef = null;
      if (section === "seeddivisionofficepersonnel") targetRef = seeddivisionofficepersonnelRef;
      if (section === "barangayeducarecenterandteacher") targetRef = barangayeducarecenterandteacherRef;
      if (section === "officehours") targetRef = officehoursRef;

      if (targetRef?.current && scrollViewRef.current) {
        // Works on web & native
        const node = targetRef.current;
        const scrollNode = scrollViewRef.current;

        // If running on web, use DOM scrollIntoView
        if (Platform.OS === "web" && node.scrollIntoView) {
          node.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          // Fallback for native
          node.measureLayout(scrollNode, (x, y) => {
            scrollNode.scrollTo({ y, animated: true });
          });
        }
      }
    }
  }, [section]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView ref={scrollViewRef} contentContainerStyle={styles.content}>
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
        <ThemedView ref={seeddivisionofficepersonnelRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">📧 SEED Division Office Personnel</ThemedText>
          <ThemedText>info@educare.edu</ThemedText>
        </ThemedView>

        {/* Address Section */}
        <ThemedView ref={barangayeducarecenterandteacherRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">📍 Barangay Educare Center and Teacher</ThemedText>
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
        <ThemedView ref={officehoursRef} style={styles.sectionContainer}>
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
});
