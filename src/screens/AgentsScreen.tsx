import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {colors} from '../theme/colors';
import {agents} from '../data/agents';
import AgentCard from '../components/AgentCard';
import {RootStackParamList} from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AgentsScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Agents</Text>
        <Text style={styles.headerSub}>Expert guidance for every transaction</Text>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Team Intro */}
        <View style={styles.teamIntro}>
          <Text style={styles.teamIntroText}>
            Our team of dedicated real estate professionals brings deep local expertise and a commitment to exceptional service. Each agent is carefully selected for their market knowledge, integrity, and passion for finding the perfect match between clients and properties.
          </Text>
        </View>

        {/* Agents */}
        {agents.map(agent => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onPress={() => navigation.navigate('AgentDetail', {agentId: agent.id})}
          />
        ))}

        {/* Team Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Our Track Record</Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>$500M+</Text>
              <Text style={styles.statLabel}>Total Sales</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>35+</Text>
              <Text style={styles.statLabel}>Years Combined</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>500+</Text>
              <Text style={styles.statLabel}>Happy Clients</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSub: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  teamIntro: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  teamIntroText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  statsCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
  },
  statsTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: colors.secondary,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
});
