import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

import { LinksScreen } from '@/screens/Links/Links';
import { CollectionsScreen } from '@/screens/Collections/Collections';
import { TagsScreen } from '@/screens/Tags/Tags';
import { SettingsScreen } from '@/screens/Settings/Settings';
import { IconByVariant } from '@/components/atoms';

const Tab = createBottomTabNavigator();

// Custom Chat Button Component
function ChatButton({ onPress }: { onPress: () => void }) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      style={[styles.chatButton, { backgroundColor: colors.accent.primary }]}
      onPress={onPress}
    >
      <IconByVariant name="message-circle" size={24} color="white" />
    </TouchableOpacity>
  );
}

export function TabNavigator() {
  const { colors } = useTheme();

  const handleChatPress = () => {
    console.log('Chat button pressed');
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          if (route.name === 'Links') {
            iconName = 'link';
          } else if (route.name === 'Collections') {
            iconName = 'library-big';
          } else if (route.name === 'Tags') {
            iconName = 'hash';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
          } else {
            iconName = 'link';
          }

          return <IconByVariant name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.text.primary,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: colors.background.primary,
          borderTopColor: colors.border.primary,
          borderTopWidth: 1,
          height: 84,
          paddingBottom: 20,
          paddingTop: 10,
          paddingHorizontal: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Links" 
        component={LinksScreen}
        options={{
          title: 'Links',
        }}
      />
      <Tab.Screen 
        name="Collections" 
        component={CollectionsScreen}
        options={{
          title: 'Collections',
        }}
      />
      <Tab.Screen 
        name="Chat" 
        component={View} // Placeholder
        options={{
          title: '',
          tabBarButton: () => <ChatButton onPress={handleChatPress} />,
          tabBarLabel: '',
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            handleChatPress();
          },
        }}
      />
      <Tab.Screen 
        name="Tags" 
        component={TagsScreen}
        options={{
          title: 'Tags',
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          title: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  chatButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -28,
    alignSelf: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
