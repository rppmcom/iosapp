import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Linking,
  Alert,
} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors} from '../theme/colors';
import {agents} from '../data/agents';
import {properties, formatPrice} from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import {RootStackParamList} from '../navigation/AppNavigator';

type RoutePropType = RouteProp<RootStackParamList, 'AgentDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AgentDetailScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const {agentId} = route.params;

  const agent = agents.find(a => a.id === agentId);
  const agentProperties = properties.filter(p => p.agentId === agentId);

  if (!agent) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Agent not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${agent.phone}`).catch(() =>
      Alert.alert('Error', 'Unable to make a call'),
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${agent.email}`).catch(() =>
      Alert.alert('Error', 'Unable to open email'),
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, {backgroundColor: agent.avatarColor}]}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>

          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>{agent.initials}</Text>
            </View>
          </View>
          <Text style={styles.name}>{agent.name}</Text>
          <Text style={styles.agentTitle}>{agent.title}</Text>
        </View>

        <View style={styles.content}>
          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{agent.yearsExperience}+</Text>
              <Text style={styles.statLabel}>Years Exp.</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>${agent.totalSales}M+</Text>
              <Text style={styles.statLabel}>Total Sales</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{agentProperties.length}</Text>
              <Text style={styles.statLabel}>Listings</Text>
            </View>
          </View>

          {/* Contact Actions */}
          <View style={styles.contactActions}>
            <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
              <Text style={styles.callBtnIcon}>📞</Text>
              <Text style={styles.callBtnText}>Call Agent</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emailBtn} onPress={handleEmail}>
              <Text style={styles.emailBtnIcon}>✉️</Text>
              <Text style={styles.emailBtnText}>Send Email</Text>
            </TouchableOpacity>
          </View>

          {/* Contact Info */}
          <View style={styles.contactInfo}>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📱</Text>
              <Text style={styles.contactText}>{agent.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📧</Text>
              <Text style={styles.contactText}>{agent.email}</Text>
            </View>
          </View>

          {/* Bio */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About {agent.name.split(' ')[0]}</Text>
            <Text style={styles.bio}>{agent.bio}</Text>
          </View>

          {/* Specialties */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Specialties</Text>
            <View style={styles.specialtiesGrid}>
              {agent.specialties.map((s, i) => (
                <View key={i} style={styles.specialtyTag}>
                  <Text style={styles.specialtyText}>{s}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Agent's Listings */}
          {agentProperties.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Current Listings</Text>
              {agentProperties.map(property => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onPress={() => navigation.navigate('PropertyDetail', {propertyId: property.id})}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: colors.background},
  container: {flex: 1},
  notFound: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  notFoundText: {fontSize: 18, color: colors.text, marginBottom: 12},
  backLink: {color: colors.primary, fontSize: 16, fontWeight: '600'},
  header: {
    paddingTop: 16,
    paddingBottom: 32,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: colors.primary,
    fontWeight: '700',
    lineHeight: 32,
  },
  avatarContainer: {
    marginTop: 16,
    marginBottom: 14,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  agentTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  statsRow: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    marginTop: -20,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.border,
    alignSelf: 'center',
  },
  contactActions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  callBtnIcon: {fontSize: 16},
  callBtnText: {color: colors.white, fontWeight: '700', fontSize: 15},
  emailBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  emailBtnIcon: {fontSize: 16},
  emailBtnText: {color: colors.primary, fontWeight: '700', fontSize: 15},
  contactInfo: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    gap: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactIcon: {fontSize: 16},
  contactText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
  },
  bio: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  specialtiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  specialtyTag: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  specialtyText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
});
