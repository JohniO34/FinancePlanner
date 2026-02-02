import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../contexts/SettingsContext';

export default function SalaryCalculatorScreen({ navigation }: any) {
  const { colors, t, formatCurrency } = useSettings();
  const [gross, setGross] = useState('50000');

  const grossAmount = parseFloat(gross) || 0;
  const pension = grossAmount * 0.18;
  const health = grossAmount * 0.075;
  const taxableIncome = grossAmount - pension - health;
  const tax = taxableIncome * 0.10;
  const net = grossAmount - pension - health - tax;
  const employerCost = grossAmount * 1.05; // simplified employer contributions

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t('salary.title') });
  }, [navigation, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.content}>
        <InputField label={t('salary.gross')} value={gross} onChangeText={setGross} colors={colors} />

        <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
          <ResultRow label={t('salary.pension')} value={`-${formatCurrency(pension)}`} colors={colors} />
          <ResultRow label={t('salary.health')} value={`-${formatCurrency(health)}`} colors={colors} />
          <ResultRow label={t('salary.tax')} value={`-${formatCurrency(tax)}`} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.mainResult}>
            <Text style={[styles.mainLabel, { color: colors.text }]}>{t('salary.net')}</Text>
            <Text style={[styles.mainValue, { color: colors.primary }]}>{formatCurrency(net)}</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <ResultRow label={t('salary.employerCost')} value={formatCurrency(employerCost)} colors={colors} />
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
