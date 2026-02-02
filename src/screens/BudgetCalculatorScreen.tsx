import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../contexts/SettingsContext';

export default function BudgetCalculatorScreen({ navigation }: any) {
  const { colors, t, formatCurrency } = useSettings();
  const [income, setIncome] = useState('50000');
  const [housing, setHousing] = useState('15000');
  const [food, setFood] = useState('8000');
  const [transport, setTransport] = useState('5000');
  const [utilities, setUtilities] = useState('3000');
  const [other, setOther] = useState('5000');

  const totalSpent = [housing, food, transport, utilities, other]
    .reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
  const remaining = (parseFloat(income) || 0) - totalSpent;

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t('budget.title') });
  }, [navigation, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.content}>
        <InputField label={t('budget.income')} value={income} onChangeText={setIncome} colors={colors} />
        <InputField label={t('budget.housing')} value={housing} onChangeText={setHousing} colors={colors} />
        <InputField label={t('budget.food')} value={food} onChangeText={setFood} colors={colors} />
        <InputField label={t('budget.transport')} value={transport} onChangeText={setTransport} colors={colors} />
        <InputField label={t('budget.utilities')} value={utilities} onChangeText={setUtilities} colors={colors} />
        <InputField label={t('budget.other')} value={other} onChangeText={setOther} colors={colors} />

        <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
          <ResultRow label={t('budget.spent')} value={formatCurrency(totalSpent)} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.mainResult}>
            <Text style={[styles.mainLabel, { color: colors.text }]}>{t('budget.remaining')}</Text>
            <Text style={[styles.mainValue, { color: remaining >= 0 ? colors.primary : '#ef4444' }]}>
              {formatCurrency(remaining)}
            </Text>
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
