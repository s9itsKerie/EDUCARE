import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AboutScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">About EDUCARE</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="subtitle">Growing Minds, Shaping Futures</ThemedText>
          <ThemedText>
            EDUCARE is dedicated to providing quality education that nurtures intellectual growth, 
            character development, and practical skills preparation for the future.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Our Mission</ThemedText>
          <ThemedText>
            To create an inclusive learning environment where every student can thrive, 
            discover their potential, and develop the skills needed for lifelong success.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Our Values</ThemedText>
          <ThemedText>• Excellence in Education</ThemedText>
          <ThemedText>• Integrity and Character</ThemedText>
          <ThemedText>• Innovation and Creativity</ThemedText>
          <ThemedText>• Community and Collaboration</ThemedText>
          <ThemedText>• Respect and Inclusivity</ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Why Choose EDUCARE?</ThemedText>
          <ThemedText>
            With experienced faculty, modern facilities, and a proven track record of student success, 
            EDUCARE provides the foundation for academic and personal growth.
          </ThemedText>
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
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionContainer: {
    marginBottom: 20,
    gap: 8,
  },
});