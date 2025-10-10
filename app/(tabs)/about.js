import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function AboutScreen() {
  const { section } = useLocalSearchParams();
  const scrollViewRef = useRef(null);

  // Refs for specific sections
  const missionRef = useRef(null);
  const visionRef = useRef(null);
  const corevalueRef = useRef(null);
  const historyofeducareRef = useRef(null);
  const educaredivisionofficelocationRef = useRef(null);

  useEffect(() => {
    if (section && scrollViewRef.current) {
      let targetRef = null;
      if (section === "mission") targetRef = missionRef;
      if (section === "vision") targetRef = visionRef;
      if (section === "corevalue") targetRef = corevalueRef;
      if (section === "historyofeducare") targetRef = historyofeducareRef;
      if (section === "educaredivisionofficelocation")
        targetRef = educaredivisionofficelocationRef;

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
          <ThemedText type="title">About EDUCARE</ThemedText>
        </ThemedView>

        {/* Overview */}
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="subtitle">
            Growing Minds, Shaping Futures
          </ThemedText>
          <ThemedText>
            EDUCARE is dedicated to providing quality education that nurtures
            intellectual growth, character development, and practical skills
            preparation for the future.
          </ThemedText>
        </ThemedView>

        {/* Mission */}
        <ThemedView ref={missionRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Our Mission</ThemedText>
          <ThemedText>
            To create an inclusive learning environment where every student can
            thrive, discover their potential, and develop the skills needed for
            lifelong success.
          </ThemedText>
        </ThemedView>

        {/* Vision */}
        <ThemedView ref={visionRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Our Vision</ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
          <ThemedText>
            Empower learners to become compassionate, creative, and capable
            individuals who contribute positively to society.
          </ThemedText>
        </ThemedView>

        {/* Core Value, etc. */}
        <ThemedView ref={corevalueRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Core Value</ThemedText>
          <ThemedText>• Excellence in Education</ThemedText>
          <ThemedText>• Integrity and Character</ThemedText>
          <ThemedText>• Innovation and Creativity</ThemedText>
          <ThemedText>• Community and Collaboration</ThemedText>
          <ThemedText>• Respect and Inclusivity</ThemedText>
        </ThemedView>

        {/* History of EduCare, etc. */}
        <ThemedView ref={historyofeducareRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">History of EduCare</ThemedText>
          <ThemedText>• Excellence in Education</ThemedText>
          <ThemedText>• Integrity and Character</ThemedText>
          <ThemedText>• Innovation and Creativity</ThemedText>
          <ThemedText>• Community and Collaboration</ThemedText>
          <ThemedText>• Respect and Inclusivity</ThemedText>
        </ThemedView>

        {/* Educare Division Office Location, etc. */}
        <ThemedView ref={educaredivisionofficelocationRef} style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Educare Division Office Location</ThemedText>
          <ThemedText>• Excellence in Education</ThemedText>
          <ThemedText>• Integrity and Character</ThemedText>
          <ThemedText>• Innovation and Creativity</ThemedText>
          <ThemedText>• Community and Collaboration</ThemedText>
          <ThemedText>• Respect and Inclusivity</ThemedText>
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
