import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {colors} from '../theme/colors';

interface CalculationResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  principalPayment: number;
  interestPayment: number;
}

const LOAN_TERMS = [10, 15, 20, 25, 30];

export default function MortgageCalculatorScreen() {
  const [homePrice, setHomePrice] = useState('500000');
  const [downPayment, setDownPayment] = useState('100000');
  const [interestRate, setInterestRate] = useState('7.5');
  const [loanTerm, setLoanTerm] = useState(30);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const downPaymentPercent =
    homePrice && downPayment && parseFloat(homePrice) > 0
      ? ((parseFloat(downPayment) / parseFloat(homePrice)) * 100).toFixed(1)
      : '0';

  const calculate = useCallback(() => {
    const price = parseFloat(homePrice.replace(/,/g, ''));
    const down = parseFloat(downPayment.replace(/,/g, ''));
    const rate = parseFloat(interestRate);

    if (!price || !down || !rate || isNaN(price) || isNaN(down) || isNaN(rate)) {
      return;
    }

    const principal = price - down;
    if (principal <= 0) {
      return;
    }

    const monthlyRate = rate / 100 / 12;
    const numPayments = loanTerm * 12;

    let monthlyPayment: number;
    if (monthlyRate === 0) {
      monthlyPayment = principal / numPayments;
    } else {
      monthlyPayment =
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
    }

    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      principalPayment: principal,
      interestPayment: totalInterest,
    });
  }, [homePrice, downPayment, interestRate, loanTerm]);

  const formatCurrency = (value: number) =>
    `$${Math.round(value).toLocaleString()}`;

  const principalPercent = result
    ? (result.principalPayment / result.totalPayment) * 100
    : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Mortgage Calculator</Text>
            <Text style={styles.headerSub}>Estimate your monthly payments</Text>
          </View>

          <View style={styles.content}>
            {/* Input Card */}
            <View style={styles.inputCard}>
              {/* Home Price */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Home Price</Text>
                <View style={styles.inputRow}>
                  <Text style={styles.inputPrefix}>$</Text>
                  <TextInput
                    style={styles.input}
                    value={homePrice}
                    onChangeText={setHomePrice}
                    keyboardType="numeric"
                    placeholder="500,000"
                    placeholderTextColor={colors.textLight}
                  />
                </View>
              </View>

              {/* Down Payment */}
              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <Text style={styles.inputLabel}>Down Payment</Text>
                  <Text style={styles.inputBadge}>{downPaymentPercent}%</Text>
                </View>
                <View style={styles.inputRow}>
                  <Text style={styles.inputPrefix}>$</Text>
                  <TextInput
                    style={styles.input}
                    value={downPayment}
                    onChangeText={setDownPayment}
                    keyboardType="numeric"
                    placeholder="100,000"
                    placeholderTextColor={colors.textLight}
                  />
                </View>
              </View>

              {/* Interest Rate */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Interest Rate (Annual)</Text>
                <View style={styles.inputRow}>
                  <TextInput
                    style={[styles.input, styles.inputFlex]}
                    value={interestRate}
                    onChangeText={setInterestRate}
                    keyboardType="decimal-pad"
                    placeholder="7.5"
                    placeholderTextColor={colors.textLight}
                  />
                  <Text style={styles.inputSuffix}>%</Text>
                </View>
              </View>

              {/* Loan Term */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Loan Term</Text>
                <View style={styles.termRow}>
                  {LOAN_TERMS.map(term => (
                    <TouchableOpacity
                      key={term}
                      style={[styles.termBtn, loanTerm === term && styles.termBtnActive]}
                      onPress={() => setLoanTerm(term)}>
                      <Text style={[styles.termBtnText, loanTerm === term && styles.termBtnTextActive]}>
                        {term}yr
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Calculate Button */}
              <TouchableOpacity style={styles.calculateBtn} onPress={calculate}>
                <Text style={styles.calculateBtnText}>Calculate Payment</Text>
              </TouchableOpacity>
            </View>

            {/* Results */}
            {result && (
              <View style={styles.resultCard}>
                {/* Monthly Payment (Hero) */}
                <View style={styles.monthlySection}>
                  <Text style={styles.monthlyLabel}>Monthly Payment</Text>
                  <Text style={styles.monthlyValue}>{formatCurrency(result.monthlyPayment)}</Text>
                  <Text style={styles.monthlySub}>
                    {loanTerm}-year fixed · {interestRate}% rate
                  </Text>
                </View>

                {/* Breakdown Bar */}
                <View style={styles.barContainer}>
                  <View style={[styles.barSegment, {flex: principalPercent, backgroundColor: colors.primary}]} />
                  <View style={[styles.barSegment, {flex: 100 - principalPercent, backgroundColor: colors.secondary}]} />
                </View>
                <View style={styles.barLegend}>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, {backgroundColor: colors.primary}]} />
                    <Text style={styles.legendText}>Principal</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, {backgroundColor: colors.secondary}]} />
                    <Text style={styles.legendText}>Interest</Text>
                  </View>
                </View>

                {/* Detail Stats */}
                <View style={styles.detailGrid}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Loan Amount</Text>
                    <Text style={styles.detailValue}>{formatCurrency(result.principalPayment)}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Total Interest</Text>
                    <Text style={[styles.detailValue, {color: colors.secondary}]}>
                      {formatCurrency(result.totalInterest)}
                    </Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Total Cost</Text>
                    <Text style={styles.detailValue}>{formatCurrency(result.totalPayment)}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Loan Term</Text>
                    <Text style={styles.detailValue}>{loanTerm} years</Text>
                  </View>
                </View>

                <Text style={styles.disclaimer}>
                  * Estimate only. Does not include taxes, insurance, HOA fees, or PMI. Contact an RPPM agent for a personalized quote.
                </Text>
              </View>
            )}

            {/* Info Card */}
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>💡 Helpful Tips</Text>
              <View style={styles.infoItem}>
                <Text style={styles.infoText}>
                  <Text style={styles.infoBold}>20% down</Text> avoids Private Mortgage Insurance (PMI), saving you $100–200/month.
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoText}>
                  <Text style={styles.infoBold}>Shorter terms</Text> mean higher monthly payments but significantly less interest paid overall.
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoText}>
                  <Text style={styles.infoBold}>Pre-approval</Text> strengthens your offer. Contact an RPPM agent to get started.
                </Text>
              </View>
            </View>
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
  inputCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 18,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  inputBadge: {
    backgroundColor: colors.primaryLight,
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  inputPrefix: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textSecondary,
    marginRight: 4,
  },
  inputSuffix: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textSecondary,
    marginLeft: 4,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 12,
  },
  inputFlex: {
    flex: 1,
  },
  termRow: {
    flexDirection: 'row',
    gap: 8,
  },
  termBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  termBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  termBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  termBtnTextActive: {
    color: colors.white,
  },
  calculateBtn: {
    backgroundColor: colors.secondary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  calculateBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  monthlySection: {
    backgroundColor: colors.primary,
    padding: 24,
    alignItems: 'center',
  },
  monthlyLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  monthlyValue: {
    color: colors.white,
    fontSize: 48,
    fontWeight: '900',
    marginBottom: 6,
  },
  monthlySub: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
  barContainer: {
    flexDirection: 'row',
    height: 10,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 5,
    overflow: 'hidden',
  },
  barSegment: {
    height: '100%',
  },
  barLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 10,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    paddingTop: 0,
    gap: 0,
  },
  detailItem: {
    width: '50%',
    padding: 12,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  disclaimer: {
    fontSize: 11,
    color: colors.textLight,
    textAlign: 'center',
    padding: 16,
    paddingTop: 0,
    lineHeight: 16,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 14,
  },
  infoItem: {
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  infoBold: {
    fontWeight: '700',
    color: colors.primary,
  },
});
