import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AdmissionScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Admission</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="subtitle">Welcome to EDUCARE Admission</ThemedText>
          <ThemedText>
            Start your educational journey with us. We offer comprehensive programs designed to nurture and develop young minds.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
          <ThemedText type="defaultSemiBold">Admission Requirements:</ThemedText>
          <ThemedText>• Completed application form</ThemedText>
          <ThemedText>• Academic transcripts</ThemedText>
          <ThemedText>• Letters of recommendation</ThemedText>
          <ThemedText>• Personal statement</ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionContainer}>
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
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionContainer: {
    marginBottom: 20,
    gap: 8,
  },
});