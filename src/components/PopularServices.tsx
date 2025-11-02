import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Smartphone, CarFront, Satellite, Banknote } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const PopularServices = () => {
  const services = [
    { Icon: Smartphone, label: 'Mobile\nRecharge' },
    { Icon: CarFront, label: 'FASTag\nRecharge' },
    { Icon: Satellite, label: 'DTH' },
    { Icon: Banknote, label: 'Loan\nRepayment' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Popular</Text>
        <View style={styles.grid}>
          {services.map((item, index) => (
            <TouchableOpacity key={index} style={styles.item}>
              <View style={styles.iconContainer}>
                <item.Icon size={24} color={colors.primary} />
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
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: fontSize.xs,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default PopularServices;
