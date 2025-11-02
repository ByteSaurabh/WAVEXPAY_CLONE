import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Droplet, Lightbulb, Cylinder, Smartphone, Router, CreditCard, Flame } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const UtilitiesSection = () => {
  const utilities = [
    { Icon: Home, label: 'Rent' },
    { Icon: Droplet, label: 'Water' },
    { Icon: Lightbulb, label: 'Electricity' },
    { Icon: Cylinder, label: 'Cylinder' },
    { Icon: Smartphone, label: 'Postpaid' },
    { Icon: Router, label: 'Broadband' },
    { Icon: CreditCard, label: 'Credit Card' },
    { Icon: Flame, label: 'Piped Gas' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Utilities</Text>
        <View style={styles.grid}>
          {utilities.map((item, index) => (
            <View key={index} style={styles.itemWrapper}>
              <TouchableOpacity style={styles.item}>
                <View style={styles.iconContainer}>
                  <item.Icon size={24} color={colors.primary} />
                </View>
                <Text style={styles.label}>{item.label}</Text>
              </TouchableOpacity>
            </View>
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
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  itemWrapper: {
    width: '25%',
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  item: {
    alignItems: 'center',
    gap: spacing.sm,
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

export default UtilitiesSection;
