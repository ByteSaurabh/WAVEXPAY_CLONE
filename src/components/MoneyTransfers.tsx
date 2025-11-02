import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { UserSquare, Building2, ArrowLeftRight, Landmark } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const MoneyTransfers = () => {
  const transfers = [
    { Icon: UserSquare, label: 'Pay to\nContact' },
    { Icon: Building2, label: 'To Bank/\nUPI ID' },
    { Icon: ArrowLeftRight, label: 'Self\nAccount' },
    { Icon: Landmark, label: 'Check\nBalance' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Money Transfers</Text>
        <View style={styles.grid}>
          {transfers.map((item, index) => (
            <TouchableOpacity key={index} style={styles.item}>
              <View style={styles.iconContainer}>
                <item.Icon size={28} color={colors.white} />
              </View>
              <Text style={styles.label}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  item: {
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: fontSize.xs,
    color: colors.text,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 16,
  },
});

export default MoneyTransfers;
