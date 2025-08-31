import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

import { useTheme } from '@/theme';

import { Container } from '@/components/ui';
import { IconByVariant } from '@/components/atoms';

export function TagsScreen() {
  const { colors } = useTheme();

  // Mock data for demonstration
  const mockTags = [
    {
      id: 1,
      name: 'Technology',
      description: 'Tech-related content',
      linkCount: 45,
      color: '#3B82F6',
    },
    {
      id: 2,
      name: 'Productivity',
      description: 'Productivity tips and tools',
      linkCount: 28,
      color: '#10B981',
    },
    {
      id: 3,
      name: 'Design',
      description: 'Design inspiration and resources',
      linkCount: 36,
      color: '#F59E0B',
    },
    {
      id: 4,
      name: 'Business',
      description: 'Business insights and strategies',
      linkCount: 22,
      color: '#EF4444',
    },
    {
      id: 5,
      name: 'Science',
      description: 'Scientific discoveries and research',
      linkCount: 19,
      color: '#8B5CF6',
    },
  ];

  return (
    <Container>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text.primary }]}>
          Tags
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.text.tertiary }]}>
          Organize your links with tags
        </Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {mockTags.map((tag) => (
          <View key={tag.id} style={[styles.tagCard, { backgroundColor: colors.background.primary, borderColor: colors.border.primary }]}>
            <View style={styles.tagHeader}>
              <View style={[styles.tagIcon, { backgroundColor: tag.color }]}>
                <IconByVariant name="hash" size={20} color="white" />
              </View>
              <View style={styles.tagInfo}>
                <Text style={[styles.tagName, { color: colors.text.primary }]}>
                  #{tag.name}
                </Text>
                <Text style={[styles.tagDescription, { color: colors.text.tertiary }]}>
                  {tag.description}
                </Text>
                <Text style={[styles.linkCount, { color: colors.text.secondary }]}>
                  {tag.linkCount} links
                </Text>
              </View>
              <TouchableOpacity style={styles.tagActions}>
                <IconByVariant name="edit" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.createButton, { backgroundColor: colors.accent.primary }]}
          onPress={() => console.log('Create new tag')}
        >
          <IconByVariant name="add" size={20} color="white" />
          <Text style={[styles.createButtonText, { color: 'white' }]}>
            Create Tag
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
  },
  tagCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tagHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tagInfo: {
    flex: 1,
  },
  tagName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  tagDescription: {
    fontSize: 14,
    marginBottom: 4,
  },
  linkCount: {
    fontSize: 12,
  },
  tagActions: {
    padding: 8,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 32,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
}); 