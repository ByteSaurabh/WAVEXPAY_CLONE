import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { HandCoins, Church, Building, UtensilsCrossed } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const AdditionalServices = () => {
  const services = [
    { Icon: HandCoins, label: 'Donate' },
    { Icon: Church, label: 'Devotion' },
    { Icon: Building, label: 'Ram Mandir' },
    { Icon: UtensilsCrossed, label: 'Donate meal' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Donations & Devotion</Text>
        <View style={styles.grid}>
          {services.map((item, index) => (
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
    paddingBottom: 100,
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

export default AdditionalServices;