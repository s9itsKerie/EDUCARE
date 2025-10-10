import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function AdmissionScreen() {
  const { section } = useLocalSearchParams();
  const scrollViewRef = useRef(null);
  const requirementsRef = useRef(null);
  const processRef = useRef(null);

  useEffect(() => {
    if (section && scrollViewRef.current) {
      let targetRef = null;
      if (section === "requirements") targetRef = requirementsRef;
      if (section === "process") targetRef = processRef;

      if (targetRef?.current && scrollViewRef.current) {
        const node = targetRef.current;
        const scrollNode = scrollViewRef.current;

        if (Platform.OS === "web" && node.scrollIntoView) {
          node.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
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
          <ThemedText type="title">Admission</ThemedText>
        </ThemedView>

        {/* Welcome section */}
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="subtitle">Welcome to EDUCARE Admission</ThemedText>
          <ThemedText>
            Start your educational journey with us. We offer programs designed
            to nurture young minds.
          </ThemedText>
        </ThemedView>

        {/* Requirements section */}
        <ThemedView ref={requirementsRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">
            Admission Requirements:
          </ThemedText>
          <ThemedText>• Completed application form</ThemedText>
          <ThemedText>• Academic transcripts</ThemedText>
          <ThemedText>• Letters of recommendation</ThemedText>
          <ThemedText>• Personal statement</ThemedText>
        </ThemedView>

        {/* Process section */}
        <ThemedView ref={processRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Application Process:</ThemedText>
          <ThemedText>1. Submit online application</ThemedText>
          <ThemedText>2. Document verification</ThemedText>
          <ThemedText>3. Interview process</ThemedText>
          <ThemedText>4. Final admission decision</ThemedText>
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
