import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {colors} from '../theme/colors';

// Screens
import HomeScreen from '../screens/HomeScreen';
import PropertyListingsScreen from '../screens/PropertyListingsScreen';
import PropertyDetailScreen from '../screens/PropertyDetailScreen';
import AgentsScreen from '../screens/AgentsScreen';
import AgentDetailScreen from '../screens/AgentDetailScreen';
import ContactScreen from '../screens/ContactScreen';
import MortgageCalculatorScreen from '../screens/MortgageCalculatorScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  PropertyDetail: {propertyId: string};
  AgentDetail: {agentId: string};
};

export type TabParamList = {
  Home: undefined;
  Listings: undefined;
  Agents: undefined;
  Calculator: undefined;
  Contact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabIcon({icon, focused}: {icon: string; focused: boolean}) {
  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <Text style={[styles.icon, focused && styles.iconActive]}>{icon}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({focused}) => <TabIcon icon="🏡" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Listings"
        component={PropertyListingsScreen}
        options={{
          tabBarIcon: ({focused}) => <TabIcon icon="🏢" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Agents"
        component={AgentsScreen}
        options={{
          tabBarIcon: ({focused}) => <TabIcon icon="👤" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Calculator"
        component={MortgageCalculatorScreen}
        options={{
          tabBarLabel: 'Mortgage',
          tabBarIcon: ({focused}) => <TabIcon icon="🧮" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          tabBarIcon: ({focused}) => <TabIcon icon="✉️" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
      <Stack.Screen name="AgentDetail" component={AgentDetailScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingTop: 6,
    paddingBottom: 4,
    height: 64,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 10,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  iconContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  iconContainerActive: {
    backgroundColor: colors.surfaceAlt,
  },
  icon: {
    fontSize: 20,
    opacity: 0.6,
  },
  iconActive: {
    opacity: 1,
  },
});
