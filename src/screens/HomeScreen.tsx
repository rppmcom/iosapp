import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors} from '../theme/colors';
import {properties, formatPrice} from '../data/properties';
import {agents} from '../data/agents';
import PropertyCard from '../components/PropertyCard';
import AgentCard from '../components/AgentCard';
import {RootStackParamList} from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const featuredProperties = properties.filter(p => p.tag === 'Featured' || p.tag === 'New Listing');
  const forSale = properties.filter(p => p.type === 'For Sale').length;
  const forRent = properties.filter(p => p.type === 'For Rent').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerGreeting}>Welcome to</Text>
            <Text style={styles.headerBrand}>RPPM</Text>
            <Text style={styles.headerTagline}>Real Property Portfolio Management</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>🏆</Text>
            <Text style={styles.headerBadgeLabel}>Top{'\n'}Firm</Text>
          </View>
        </View>

        {/* Stats Banner */}
        <View style={styles.statsBanner}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{forSale}</Text>
            <Text style={styles.statDesc}>For Sale</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{forRent}</Text>
            <Text style={styles.statDesc}>For Rent</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{agents.length}</Text>
            <Text style={styles.statDesc}>Agents</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.quickAction, {backgroundColor: colors.primary}]}
            onPress={() => navigation.navigate('MainTabs' as any)}>
            <Text style={styles.quickActionIcon}>🔍</Text>
            <Text style={styles.quickActionText}>Search{'\n'}Properties</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.quickAction, {backgroundColor: colors.secondary}]}
            onPress={() => navigation.navigate('MainTabs' as any)}>
            <Text style={styles.quickActionIcon}>🧮</Text>
            <Text style={styles.quickActionText}>Mortgage{'\n'}Calculator</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.quickAction, {backgroundColor: colors.primaryLight}]}
            onPress={() => navigation.navigate('MainTabs' as any)}>
            <Text style={styles.quickActionIcon}>📞</Text>
            <Text style={styles.quickActionText}>Contact{'\n'}an Agent</Text>
          </TouchableOpacity>
        </View>

        {/* Featured Properties */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Properties</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MainTabs' as any)}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
            {featuredProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                compact
                onPress={() => navigation.navigate('PropertyDetail', {propertyId: property.id})}
              />
            ))}
          </ScrollView>
        </View>

        {/* Meet Our Agents */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Our Agents</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MainTabs' as any)}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {agents.slice(0, 2).map(agent => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onPress={() => navigation.navigate('AgentDetail', {agentId: agent.id})}
            />
          ))}
        </View>

        {/* Why RPPM */}
        <View style={styles.whySection}>
          <Text style={styles.whyTitle}>Why Choose RPPM?</Text>
          {[
            {icon: '🏆', text: 'Top-ranked real estate firm in South Florida'},
            {icon: '💼', text: 'Over $500M in closed transactions'},
            {icon: '🤝', text: 'Personalized white-glove service'},
            {icon: '📍', text: 'Deep local market expertise'},
          ].map((item, index) => (
            <View key={index} style={styles.whyItem}>
              <Text style={styles.whyIcon}>{item.icon}</Text>
              <Text style={styles.whyText}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2024 RPPM — Real Property Portfolio Management</Text>
          <Text style={styles.footerSub}>Licensed Real Estate Brokerage</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerGreeting: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headerBrand: {
    color: colors.white,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 4,
    lineHeight: 46,
  },
  headerTagline: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  headerBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 10,
  },
  headerBadgeText: {
    fontSize: 24,
  },
  headerBadgeLabel: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 2,
  },
  statsBanner: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: -16,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
  },
  statDesc: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
    alignSelf: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 10,
  },
  quickAction: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  quickActionText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 15,
  },
  section: {
    paddingTop: 28,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.secondary,
  },
  horizontalList: {
    marginLeft: -4,
    paddingLeft: 4,
  },
  whySection: {
    margin: 16,
    marginTop: 28,
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 24,
  },
  whyTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 18,
  },
  whyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  whyIcon: {
    fontSize: 22,
  },
  whyText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    padding: 24,
    paddingTop: 8,
  },
  footerText: {
    color: colors.textLight,
    fontSize: 11,
    textAlign: 'center',
  },
  footerSub: {
    color: colors.textLight,
    fontSize: 10,
    marginTop: 2,
    opacity: 0.7,
  },
});
