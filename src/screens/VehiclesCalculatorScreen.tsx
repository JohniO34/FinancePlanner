import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../contexts/SettingsContext';

export default function VehiclesCalculatorScreen({ navigation }: any) {
  const { colors, t, formatCurrency } = useSettings();
  const [value, setValue] = useState('500000');
  const [age, setAge] = useState('3');
  const [co2, setCo2] = useState('150');

  const vehicleValue = parseFloat(value) || 0;
  const importDuty = vehicleValue * 0.05;
  const vat = (vehicleValue + importDuty) * 0.18;
  const ecoTax = (parseFloat(co2) || 0) > 140 ? 30750 : 15375;
  const homologation = 18450;
  const total = importDuty + vat + ecoTax + homologation;

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: t('vehicles.title') });
  }, [navigation, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <ScrollView style={styles.content}>
        <InputField label={t('vehicles.value')} value={value} onChangeText={setValue} colors={colors} />
        <InputField label={t('vehicles.age')} value={age} onChangeText={setAge} colors={colors} />
        <InputField label={t('vehicles.co2')} value={co2} onChangeText={setCo2} colors={colors} />

        <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
          <ResultRow label={t('vehicles.importDuty')} value={formatCurrency(importDuty)} colors={colors} />
          <ResultRow label={t('vehicles.vat')} value={formatCurrency(vat)} colors={colors} />
          <ResultRow label={t('vehicles.ecoTax')} value={formatCurrency(ecoTax)} colors={colors} />
          <ResultRow label={t('vehicles.homologation')} value={formatCurrency(homologation)} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.mainResult}>
            <Text style={[styles.mainLabel, { color: colors.text }]}>{t('vehicles.total')}</Text>
            <Text style={[styles.mainValue, { color: colors.primary }]}>{formatCurrency(total)}</Text>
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
