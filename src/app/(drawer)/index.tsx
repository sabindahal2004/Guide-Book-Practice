import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Link} from 'expo-router';
import bookData from '../data/bookData';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.bookTitle}>{bookData.title}</Text>
        <Text style={styles.author}>लेखक: {bookData.author}</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>अध्यायहरू</Text>

        {bookData.chapters.map(chapter => (
          <Link key={chapter.id} href={`/chapter/${chapter.id}`} asChild>
            <TouchableOpacity style={styles.chapterCard}>
              <View style={styles.chapterHeader}>
                <Text style={styles.chapterNumber}>अध्याय {chapter.id}</Text>
                <Text style={styles.duration}>{chapter.duration}</Text>
              </View>
              <Text style={styles.chapterTitle}>{chapter.title}</Text>
              <Text style={styles.chapterDescription}>
                {chapter.description}
              </Text>
              <View style={styles.readMoreContainer}>
                <Text style={styles.readMoreText}>पढ्न जारी राख्नुहोस →</Text>
              </View>
            </TouchableOpacity>
          </Link>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2E86AB',
    padding: 20,
    paddingTop: 40,
  },
  bookTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 5,
  },
  author: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  chapterCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  chapterNumber: {
    fontSize: 14,
    color: '#2E86AB',
    fontWeight: '600',
  },
  duration: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  chapterDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  readMoreContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  readMoreText: {
    color: '#2E86AB',
    fontWeight: '600',
    textAlign: 'right',
  },
});
