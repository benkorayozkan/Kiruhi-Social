
/*
 * Bottom Tabs Navigator
 * https://reactnavigation.org/docs/bottom-tab-navigator/
 */
import { Tabs } from 'expo-router';
import {
  House,
  Search,
  Clapperboard,
  UserRound,
} from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        /* Tab bar colors */
        tabBarActiveTintColor: '#A855F7',
        tabBarInactiveTintColor: '#888888',

        /* Tab bar appearance */
        tabBarStyle: {
          height: 60,
          paddingTop: 8,
          paddingBottom: 8,
          borderTopWidth: 0,
          elevation: 0,
        },

        /* Icon positioning */
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <House color={color} size={size} />
          ),
        }}
      />

      {/* Explore */}
      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Search color={color} size={size} />
          ),
        }}
      />

      {/* Reels */}
      <Tabs.Screen
        name="reels"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Clapperboard color={color} size={size} />
          ),
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <UserRound color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
