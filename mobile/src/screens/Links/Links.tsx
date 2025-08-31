import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';

import { useTheme } from '@/theme';

import { Container } from '@/components/ui';
import { IconByVariant } from '@/components/atoms';

export function LinksScreen() {
  const { colors } = useTheme();

  // Mock data for demonstration
  const mockLinks = [
    {
      id: 1,
      source: 'Facebook',
      sourceIcon: 'link',
      time: '4h ago',
      headline: 'France Just Built a Rocket Engine That Works Without Fire — And It\'s a Game-Changer for Space',
      tags: ['Space', '#Rocket'],
    },
    {
      id: 2,
      source: 'LinkedIn',
      sourceIcon: 'link',
      time: '6h ago',
      headline: 'The Future of AI: How Machine Learning is Transforming Industries',
      tags: ['AI', 'Technology'],
    },
    {
      id: 3,
      source: 'Medium',
      sourceIcon: 'link',
      time: '1d ago',
      headline: '10 Productivity Hacks That Actually Work in 2024',
      tags: ['Productivity', 'Tips'],
    },
  ];

  return (
    <Container>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text.primary }]}>
          My Links
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.text.tertiary }]}>
          {mockLinks.length} links saved
        </Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {mockLinks.map((link) => (
          <View key={link.id} style={[styles.card, { backgroundColor: colors.background.primary, borderColor: colors.border.primary }]}>
            <View style={styles.cardHeader}>
              <View style={styles.sourceContainer}>
                <IconByVariant 
                  name="link" 
                  size={20} 
                  color="#1877F2" 
                />
                <Text style={[styles.sourceText, { color: colors.text.primary }]}>
                  {link.source}
                </Text>
              </View>
              <Text style={[styles.timeText, { color: colors.text.tertiary }]}>
                {link.time}
              </Text>
            </View>

            <Text style={[styles.headline, { color: colors.text.primary }]}>
              {link.headline}
            </Text>

            <View style={styles.tagsContainer}>
              {link.tags.map((tag: string, index: number) => (
                <View key={index} style={[styles.tag, { backgroundColor: colors.background.secondary }]}>
                  <Text style={[styles.tagText, { color: colors.text.secondary }]}>
                    {tag}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.actionBar}>
              <TouchableOpacity style={styles.actionButton}>
                <IconByVariant name="star-outline" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <IconByVariant name="external" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <IconByVariant name="edit" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <IconByVariant name="trash" size={20} color={colors.text.tertiary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.accent.primary }]}
          onPress={() => console.log('Add new link')}
        >
          <IconByVariant name="add" size={24} color="white" />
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
  linksContainer: {
    paddingHorizontal: 20,
  },
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sourceText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  timeText: {
    fontSize: 12,
  },
  headline: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  actionButton: {
    padding: 8,
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
}); 