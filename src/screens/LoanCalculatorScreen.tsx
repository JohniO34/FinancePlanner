import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../contexts/SettingsContext';

export default function LoanCalculatorScreen({ navigation }: any) {
  const { colors, t, formatCurrency } = useSettings();
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('6');
  const [years, setYears] = useState('5');

  const principal = parseFloat(amount) || 0;
  const monthlyRate = (parseFloat(rate) || 0) / 100 / 12;
  const totalMonths = (parseFloat(years) || 0) * 12;

  let monthlyPayment = 0;
  if (monthlyRate > 0 && totalMonths > 0 && principal > 0) {
    monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
                     (Math.pow(1 + monthlyRate, totalMonths) - 1);
  }

  const totalAmount = monthlyPayment * totalMonths;
  const totalInterest = totalAmount - principal;

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t('loan.title') });
  }, [navigation, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.content}>
        <InputField
          label={t('loan.amount')}
          value={amount}
          onChangeText={setAmount}
          colors={colors}
        />
        <InputField
          label={t('loan.rate')}
          value={rate}
          onChangeText={setRate}
          colors={colors}
        />
        <InputField
          label={t('loan.years')}
          value={years}
          onChangeText={setYears}
          colors={colors}
        />

        <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
          <ResultRow label={t('loan.totalInterest')} value={formatCurrency(totalInterest)} colors={colors} />
          <ResultRow label={t('loan.totalAmount')} value={formatCurrency(totalAmount)} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.mainResult}>
            <Text style={[styles.mainLabel, { color: colors.text }]}>{t('loan.monthly')}</Text>
            <Text style={[styles.mainValue, { color: colors.primary }]}>{formatCurrency(monthlyPayment)}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InputField({ label, value, onChangeText, colors }: any) {
  return (
    <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
      <Text style={[styles.inputLabel, { color: colors.textMuted }]}>{label}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
        placeholderTextColor={colors.textMuted}
      />
    </View>
  );
}

function ResultRow({ label, value, colors }: any) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.resultValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  inputContainer: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  inputLabel: { fontSize: 14, marginBottom: 8 },
  input: {
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
  },
  resultCard: {
    padding: 20,
    borderRadius: 16,
    marginTop: 8,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  resultLabel: { fontSize: 14 },
  resultValue: { fontSize: 14, fontWeight: '600' },
  divider: { height: 1, marginVertical: 12 },
  mainResult: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainLabel: { fontSize: 16, fontWeight: '600' },
  mainValue: { fontSize: 24, fontWeight: 'bold' },
});
