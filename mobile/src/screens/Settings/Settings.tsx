import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';

import { useTheme } from '@/theme';

import { Container } from '@/components/ui';
import { IconByVariant } from '@/components/atoms';

export function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  const settingsItems = [
    {
      id: 1,
      label: 'Account',
      icon: 'user',
      type: 'navigate',
    },
    {
      id: 2,
      label: 'Notifications',
      icon: 'bell',
      type: 'navigate',
    },
    {
      id: 3,
      label: 'Privacy',
      icon: 'lock',
      type: 'navigate',
    },
    {
      id: 4,
      label: 'Language',
      icon: 'language',
      type: 'navigate',
    },
    {
      id: 5,
      label: 'Theme',
      icon: 'theme',
      type: 'toggle',
      value: isDark,
      onValueChange: toggleTheme,
    },
    {
      id: 6,
      label: 'Help & Support',
      icon: 'external',
      type: 'navigate',
    },
    {
      id: 7,
      label: 'About',
      icon: 'info',
      type: 'navigate',
    },
  ];

  const renderSettingItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.settingItem, { borderBottomColor: colors.border.primary }]}
      onPress={() => {
        if (item.type === 'navigate') {
          console.log('Navigate to:', item.label);
        }
      }}
    >
      <View style={styles.settingLeft}>
        <IconByVariant name={item.icon as any} size={20} color={colors.text.tertiary} />
        <Text style={[styles.settingLabel, { color: colors.text.primary }]}>
          {item.label}
        </Text>
      </View>

      {item.type === 'toggle' ? (
        <Switch
          value={item.value}
          onValueChange={item.onValueChange}
          trackColor={{ false: colors.background.secondary, true: colors.accent.primary }}
          thumbColor={colors.background.primary}
        />
      ) : (
        <IconByVariant name="external" size={20} color={colors.text.tertiary} />
      )}
    </TouchableOpacity>
  );

  return (
    <Container>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text.primary }]}>
          Settings
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.text.tertiary }]}>
          Customize your experience
        </Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={[styles.settingsSection, { backgroundColor: colors.background.primary, borderColor: colors.border.primary }]}>
          {settingsItems.map(renderSettingItem)}
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: '#EF4444' }]}
          onPress={() => console.log('Logout pressed')}
        >
          <IconByVariant name="external" size={20} color="white" />
          <Text style={[styles.logoutButtonText, { color: 'white' }]}>
            Sign Out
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
  settingsSection: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});