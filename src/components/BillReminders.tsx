import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CreditCard, FileText } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const BillReminders = () => {
  return (
    <View style={styles.container}>
      <View style={styles.billCard}>
        <View style={styles.billInfo}>
          <View style={styles.billHeader}>
            <CreditCard size={16} color={colors.destructive} />
            <Text style={styles.cardLabel}>Credit Card-9685</Text>
          </View>
          <Text style={styles.dueText}>₹1200 due on Wed, 25 Jan</Text>
        </View>
        <TouchableOpacity style={styles.payButton}>
          <Text style={styles.payButtonText}>Pay</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.myBillsCard}>
        <FileText size={24} color={colors.primary} />
        <Text style={styles.myBillsText}>My Bills</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginTop: -spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.md,
  },
  billCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  billInfo: {
    flex: 1,
  },
  billHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.text,
  },
  dueText: {
    fontSize: fontSize.xs,
    color: colors.destructive,
    fontWeight: '500',
  },
  payButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  payButtonText: {
    color: colors.white,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  myBillsCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  myBillsText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: colors.text,
  },
});

export default BillReminders;
