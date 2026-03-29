import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {colors} from '../theme/colors';
import {agents} from '../data/agents';

type InquiryType = 'General' | 'Buying' | 'Selling' | 'Renting' | 'Viewing';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('General');
  const [selectedAgent, setSelectedAgent] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const inquiryTypes: InquiryType[] = ['General', 'Buying', 'Selling', 'Renting', 'Viewing'];

  const isValid = name.trim() && email.trim() && message.trim() && email.includes('@');

  const handleSubmit = () => {
    if (!isValid) {
      Alert.alert('Missing Info', 'Please fill in your name, email, and message.');
      return;
    }
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setInquiryType('General');
      setSelectedAgent('');
      Alert.alert(
        'Inquiry Sent!',
        'Thank you for reaching out. An RPPM agent will contact you within 24 hours.',
        [{text: 'OK'}],
      );
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Contact Us</Text>
            <Text style={styles.headerSub}>We'd love to hear from you</Text>
          </View>

          <View style={styles.content}>
            {/* Office Info */}
            <View style={styles.officeCard}>
              <Text style={styles.officeTitle}>RPPM Miami Office</Text>
              <View style={styles.officeRow}>
                <Text style={styles.officeIcon}>📍</Text>
                <Text style={styles.officeText}>1200 Brickell Avenue, Suite 1800{'\n'}Miami, FL 33131</Text>
              </View>
              <View style={styles.officeRow}>
                <Text style={styles.officeIcon}>📞</Text>
                <Text style={styles.officeText}>+1 (305) 555-0100</Text>
              </View>
              <View style={styles.officeRow}>
                <Text style={styles.officeIcon}>📧</Text>
                <Text style={styles.officeText}>info@rppm.com</Text>
              </View>
              <View style={styles.officeRow}>
                <Text style={styles.officeIcon}>🕐</Text>
                <Text style={styles.officeText}>Mon – Fri: 9am – 6pm{'\n'}Sat: 10am – 4pm</Text>
              </View>
            </View>

            {/* Inquiry Form */}
            <Text style={styles.formTitle}>Send an Inquiry</Text>

            {/* Inquiry Type */}
            <Text style={styles.label}>I'm interested in...</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeRow}>
              {inquiryTypes.map(type => (
                <TouchableOpacity
                  key={type}
                  style={[styles.typeChip, inquiryType === type && styles.typeChipActive]}
                  onPress={() => setInquiryType(type)}>
                  <Text style={[styles.typeChipText, inquiryType === type && styles.typeChipTextActive]}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Preferred Agent */}
            <Text style={styles.label}>Preferred Agent (optional)</Text>
            <View style={styles.agentsRow}>
              <TouchableOpacity
                style={[styles.agentChip, selectedAgent === '' && styles.agentChipActive]}
                onPress={() => setSelectedAgent('')}>
                <Text style={[styles.agentChipText, selectedAgent === '' && styles.agentChipTextActive]}>
                  Any Agent
                </Text>
              </TouchableOpacity>
              {agents.map(agent => (
                <TouchableOpacity
                  key={agent.id}
                  style={[styles.agentChip, selectedAgent === agent.id && styles.agentChipActive]}
                  onPress={() => setSelectedAgent(agent.id)}>
                  <Text style={[styles.agentChipText, selectedAgent === agent.id && styles.agentChipTextActive]}>
                    {agent.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Name */}
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Your full name"
              placeholderTextColor={colors.textLight}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />

            {/* Email */}
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor={colors.textLight}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Phone */}
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="+1 (305) 555-0000"
              placeholderTextColor={colors.textLight}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            {/* Message */}
            <Text style={styles.label}>Message *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Tell us about what you're looking for, your timeline, budget, and any specific requirements..."
              placeholderTextColor={colors.textLight}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />

            {/* Submit */}
            <TouchableOpacity
              style={[styles.submitBtn, (!isValid || submitting) && styles.submitBtnDisabled]}
              onPress={handleSubmit}
              disabled={!isValid || submitting}>
              <Text style={styles.submitBtnText}>
                {submitting ? 'Sending...' : 'Send Inquiry'}
              </Text>
            </TouchableOpacity>

            <Text style={styles.disclaimer}>
              By submitting this form you agree to be contacted by RPPM regarding your inquiry. We respect your privacy and will never share your information.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: colors.background},
  flex: {flex: 1},
  container: {flex: 1},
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
  content: {
    padding: 16,
  },
  officeCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  officeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
  },
  officeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 10,
  },
  officeIcon: {fontSize: 15, marginTop: 1},
  officeText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    flex: 1,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  typeRow: {
    marginBottom: 16,
  },
  typeChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: 8,
  },
  typeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  typeChipTextActive: {
    color: colors.white,
  },
  agentsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  agentChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  agentChipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryLight,
  },
  agentChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  agentChipTextActive: {
    color: colors.white,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: 16,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 13,
  },
  submitBtn: {
    backgroundColor: colors.secondary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  disclaimer: {
    fontSize: 11,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 24,
  },
});
