import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../contexts/SettingsContext';

export default function PensionCalculatorScreen({ navigation }: any) {
  const { colors, t, formatCurrency } = useSettings();
  const [currentAge, setCurrentAge] = useState('30');
  const [retireAge, setRetireAge] = useState('64');
  const [monthlyContrib, setMonthlyContrib] = useState('5000');
  const [expectedReturn, setExpectedReturn] = useState('5');

  const years = Math.max(0, (parseFloat(retireAge) || 0) - (parseFloat(currentAge) || 0));
  const months = years * 12;
  const monthly = parseFloat(monthlyContrib) || 0;
  const rate = (parseFloat(expectedReturn) || 0) / 100 / 12;

  const totalContrib = monthly * months;
  let futureValue = 0;
  if (rate > 0) {
    futureValue = monthly * ((Math.pow(1 + rate, months) - 1) / rate);
  } else {
    futureValue = totalContrib;
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t('pension.title') });
  }, [navigation, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.content}>
        <InputField label={t('pension.currentAge')} value={currentAge} onChangeText={setCurrentAge} colors={colors} />
        <InputField label={t('pension.retireAge')} value={retireAge} onChangeText={setRetireAge} colors={colors} />
        <InputField label={t('pension.monthlyContrib')} value={monthlyContrib} onChangeText={setMonthlyContrib} colors={colors} />
        <InputField label={t('pension.expectedReturn')} value={expectedReturn} onChangeText={setExpectedReturn} colors={colors} />

        <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
          <ResultRow label={t('pension.totalContrib')} value={formatCurrency(totalContrib)} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.mainResult}>
            <Text style={[styles.mainLabel, { color: colors.text }]}>{t('pension.totalValue')}</Text>
            <Text style={[styles.mainValue, { color: colors.primary }]}>{formatCurrency(futureValue)}</Text>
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
  inputContainer: { padding: 16, borderRadius: 12, marginBottom: 12 },
  inputLabel: { fontSize: 14, marginBottom: 8 },
  input: { padding: 12, borderRadius: 8, fontSize: 16, borderWidth: 1 },
  resultCard: { padding: 20, borderRadius: 16, marginTop: 8 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  resultLabel: { fontSize: 14 },
  resultValue: { fontSize: 14, fontWeight: '600' },
  divider: { height: 1, marginVertical: 12 },
  mainResult: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mainLabel: { fontSize: 16, fontWeight: '600' },
  mainValue: { fontSize: 24, fontWeight: 'bold' },
});
