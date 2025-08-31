import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

import { useTheme } from '@/theme';

import { Container } from '@/components/ui';
import { IconByVariant } from '@/components/atoms';

export function CollectionsScreen() {
  const { colors } = useTheme();

  // Mock data for demonstration
  const mockCollections = [
    {
      id: 1,
      name: 'Tech Articles',
      description: 'Interesting tech articles and tutorials',
      linkCount: 24,
      color: '#3B82F6',
    },
    {
      id: 2,
      name: 'Productivity Tips',
      description: 'Ways to improve productivity and focus',
      linkCount: 18,
      color: '#10B981',
    },
    {
      id: 3,
      name: 'Design Inspiration',
      description: 'Beautiful designs and creative ideas',
      linkCount: 32,
      color: '#F59E0B',
    },
    {
      id: 4,
      name: 'Business Insights',
      description: 'Business strategies and market analysis',
      linkCount: 15,
      color: '#EF4444',
    },
  ];

  return (
    <Container>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text.primary }]}>
          Collections
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.text.tertiary }]}>
          Organize your links into collections
        </Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {mockCollections.map((collection) => (
          <TouchableOpacity
            key={collection.id}
            style={[styles.collectionCard, { backgroundColor: colors.background.primary, borderColor: colors.border.primary }]}
            onPress={() => console.log('Open collection:', collection.name)}
          >
            <View style={styles.collectionHeader}>
              <View style={[styles.collectionIcon, { backgroundColor: collection.color }]}>
                <IconByVariant name="library-big" size={24} color="white" />
              </View>
              <View style={styles.collectionInfo}>
                <Text style={[styles.collectionName, { color: colors.text.primary }]}>
                  {collection.name}
                </Text>
                <Text style={[styles.collectionDescription, { color: colors.text.tertiary }]}>
                  {collection.description}
                </Text>
                <Text style={[styles.linkCount, { color: colors.text.secondary }]}>
                  {collection.linkCount} links
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.createButton, { backgroundColor: colors.accent.primary }]}
          onPress={() => console.log('Create new collection')}
        >
          <IconByVariant name="add" size={20} color="white" />
          <Text style={[styles.createButtonText, { color: 'white' }]}>
            Create Collection
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
  },
  collectionsContainer: {
    paddingHorizontal: 20,
  },
  collectionCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  collectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  collectionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  collectionInfo: {
    flex: 1,
  },
  collectionName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  collectionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  collectionStats: {
    alignItems: 'center',
  },
  linkCount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  linkLabel: {
    fontSize: 12,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
}); 