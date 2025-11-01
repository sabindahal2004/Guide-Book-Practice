import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>हाम्रो बारेमा</Text>
        <Text style={styles.description}>
          यो नेपाली पुस्तक मार्गदर्शन अनुप्रयोग नेपाली साहित्यप्रति रुचि राख्ने पाठकहरूको लागि बनाइएको हो। 
          हाम्रो उद्देश्य नेपाली साहित्यलाई डिजिटल माध्यममा ल्याउनु हो।
        </Text>
        
        <Text style={styles.sectionTitle}>हाम्रो सेवाहरू</Text>
        <Text style={styles.listItem}>• नेपाली पुस्तकहरूको डिजिटल संस्करण</Text>
        <Text style={styles.listItem}>• अध्याय अनुसारको अध्ययन सामग्री</Text>
        <Text style={styles.listItem}>• सजिलो अनुवाद र व्याख्या</Text>
        
        <Text style={styles.contact}>सम्पर्क: info@nepalibookguide.com</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 20,
    textAlign: 'justify',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E86AB',
    marginBottom: 15,
  },
  listItem: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    lineHeight: 22,
  },
  contact: {
    fontSize: 16,
    color: '#2E86AB',
    fontWeight: '600',
    marginTop: 20,
    textAlign: 'center',
  },
});