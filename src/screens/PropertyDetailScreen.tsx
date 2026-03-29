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
import {properties, formatPrice} from '../data/properties';
import {agents} from '../data/agents';
import {RootStackParamList} from '../navigation/AppNavigator';

type RoutePropType = RouteProp<RootStackParamList, 'PropertyDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PropertyDetailScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const {propertyId} = route.params;

  const property = properties.find(p => p.id === propertyId);
  const agent = property ? agents.find(a => a.id === property.agentId) : null;

  if (!property) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Property not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCall = () => {
    if (agent) {
      Linking.openURL(`tel:${agent.phone}`).catch(() =>
        Alert.alert('Error', 'Unable to make a call'),
      );
    }
  };

  const handleEmail = () => {
    if (agent) {
      Linking.openURL(`mailto:${agent.email}?subject=Inquiry: ${property.title}`).catch(() =>
        Alert.alert('Error', 'Unable to open email'),
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={[styles.image, {backgroundColor: property.imageColor}]}>
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>

          {/* Tags */}
          <View style={styles.imageTags}>
            <View style={styles.typeTag}>
              <Text style={styles.typeTagText}>{property.type}</Text>
            </View>
            {property.tag && (
              <View style={styles.featuredTag}>
                <Text style={styles.typeTagText}>{property.tag}</Text>
              </View>
            )}
          </View>

          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderIcon}>🏠</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Price & Title */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(property.price, property.type)}</Text>
          </View>
          <Text style={styles.title}>{property.title}</Text>
          <Text style={styles.address}>
            📍 {property.address}, {property.city}, {property.state}
          </Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{property.bedrooms}</Text>
              <Text style={styles.statLabel}>Bedrooms</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{property.bathrooms}</Text>
              <Text style={styles.statLabel}>Bathrooms</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{property.sqft.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Sq Ft</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About This Property</Text>
            <Text style={styles.description}>{property.description}</Text>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features & Amenities</Text>
            <View style={styles.featuresGrid}>
              {property.features.map((feature, index) => (
                <View key={index} style={styles.featureTag}>
                  <Text style={styles.featureCheck}>✓</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Agent */}
          {agent && (
            <View style={styles.agentCard}>
              <Text style={styles.sectionTitle}>Listed By</Text>
              <TouchableOpacity
                style={styles.agentRow}
                onPress={() => navigation.navigate('AgentDetail', {agentId: agent.id})}>
                <View style={[styles.agentAvatar, {backgroundColor: agent.avatarColor}]}>
                  <Text style={styles.agentInitials}>{agent.initials}</Text>
                </View>
                <View style={styles.agentInfo}>
                  <Text style={styles.agentName}>{agent.name}</Text>
                  <Text style={styles.agentTitle}>{agent.title}</Text>
                </View>
                <Text style={styles.agentArrow}>›</Text>
              </TouchableOpacity>

              <View style={styles.agentActions}>
                <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
                  <Text style={styles.callBtnIcon}>📞</Text>
                  <Text style={styles.callBtnText}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.emailBtn} onPress={handleEmail}>
                  <Text style={styles.emailBtnIcon}>✉️</Text>
                  <Text style={styles.emailBtnText}>Email</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleEmail}>
          <Text style={styles.ctaButtonText}>Schedule a Viewing</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: colors.background},
  container: {flex: 1},
  notFound: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  notFoundText: {fontSize: 18, color: colors.text, marginBottom: 12},
  backLink: {color: colors.primary, fontSize: 16, fontWeight: '600'},
  image: {
    height: 280,
    justifyContent: 'space-between',
    padding: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 28,
    color: colors.primary,
    fontWeight: '700',
    lineHeight: 32,
  },
  imageTags: {
    flexDirection: 'row',
    gap: 8,
    alignSelf: 'flex-end',
  },
  typeTag: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  featuredTag: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  typeTagText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  imagePlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderIcon: {
    fontSize: 64,
    opacity: 0.3,
  },
  content: {
    padding: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  price: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 28,
  },
  address: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
    gap: 8,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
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
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
  },
  featureCheck: {
    color: colors.success,
    fontWeight: '700',
    fontSize: 13,
  },
  featureText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500',
  },
  agentCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  agentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  agentAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  agentInitials: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  agentInfo: {flex: 1},
  agentName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  agentTitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  agentArrow: {
    fontSize: 24,
    color: colors.textLight,
  },
  agentActions: {
    flexDirection: 'row',
    gap: 10,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    gap: 6,
  },
  callBtnIcon: {fontSize: 16},
  callBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  emailBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingVertical: 12,
    gap: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  emailBtnIcon: {fontSize: 16},
  emailBtnText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  bottomBar: {
    backgroundColor: colors.surface,
    padding: 16,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  ctaButton: {
    backgroundColor: colors.secondary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
