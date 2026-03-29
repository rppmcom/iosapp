import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {colors} from '../theme/colors';
import {Property, formatPrice} from '../data/properties';

interface Props {
  property: Property;
  onPress: () => void;
  compact?: boolean;
}

export default function PropertyCard({property, onPress, compact}: Props) {
  return (
    <TouchableOpacity style={[styles.card, compact && styles.cardCompact]} onPress={onPress} activeOpacity={0.9}>
      {/* Image Placeholder */}
      <View style={[styles.image, {backgroundColor: property.imageColor}, compact && styles.imageCompact]}>
        <View style={styles.typeTag}>
          <Text style={styles.typeTagText}>{property.type}</Text>
        </View>
        {property.tag && (
          <View style={styles.featuredTag}>
            <Text style={styles.featuredTagText}>{property.tag}</Text>
          </View>
        )}
        <View style={styles.imageOverlay}>
          <Text style={styles.imagePlaceholderIcon}>🏠</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.price}>{formatPrice(property.price, property.type)}</Text>
        <Text style={styles.title} numberOfLines={1}>{property.title}</Text>
        <Text style={styles.address} numberOfLines={1}>
          {property.address}, {property.city}, {property.state}
        </Text>

        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{property.bedrooms}</Text>
            <Text style={styles.statLabel}>Beds</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{property.bathrooms}</Text>
            <Text style={styles.statLabel}>Baths</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{property.sqft.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Sq Ft</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  cardCompact: {
    width: 260,
    marginRight: 16,
    marginBottom: 0,
  },
  image: {
    height: 180,
    justifyContent: 'space-between',
    padding: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  imageCompact: {
    height: 150,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderIcon: {
    fontSize: 48,
    opacity: 0.4,
  },
  typeTag: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  typeTagText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  featuredTag: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  featuredTagText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: 16,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  address: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    padding: 10,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
  },
});
