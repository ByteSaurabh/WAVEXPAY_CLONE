import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Search, CreditCard, FileText, ArrowLeft } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const showCreditCardResults = searchQuery.toLowerCase().includes('credit card');

  return (
    <Modal
      visible={open}
      animationType="slide"
      transparent={false}
      onRequestClose={() => onOpenChange(false)}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => onOpenChange(false)}
            style={styles.backButton}
          >
            <ArrowLeft size={20} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.searchInputContainer}>
            <Search
              size={20}
              color="rgba(255, 255, 255, 0.6)"
              style={styles.searchIcon}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search for services..."
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              style={styles.searchInput}
              autoFocus
            />
          </View>
        </View>

        {/* Content */}
        <ScrollView style={styles.content}>
          {!searchQuery && (
            <View style={styles.emptyState}>
              <Search size={48} color="rgba(0, 0, 0, 0.3)" />
              <Text style={styles.emptyText}>
                Start typing to search for services
              </Text>
            </View>
          )}

          {showCreditCardResults && (
            <View style={styles.resultsContainer}>
              {/* Did You Mean Section */}
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>DID YOU MEAN?</Text>
                <TouchableOpacity style={styles.suggestionCard}>
                  <View style={styles.iconCircle}>
                    <CreditCard size={20} color={colors.primary} />
                  </View>
                  <View style={styles.suggestionContent}>
                    <Text style={styles.suggestionTitle}>
                      Pay Your Credit Card Bill
                    </Text>
                    <Text style={styles.suggestionSubtitle}>
                      Quick payment option
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Services Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Services</Text>
                <TouchableOpacity style={styles.serviceCard}>
                  <View style={styles.serviceLeft}>
                    <View style={styles.iconCircle}>
                      <CreditCard size={20} color={colors.primary} />
                    </View>
                    <View>
                      <Text style={styles.serviceTitle}>
                        Credit Card Bill Payment
                      </Text>
                      <Text style={styles.serviceSubtitle}>
                        Pay your bills instantly
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Bill Reminder */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Credit Card Bill Due</Text>
                <View style={styles.billCard}>
                  <View style={styles.billContent}>
                    <View style={styles.billHeader}>
                      <CreditCard size={16} color={colors.destructive} />
                      <Text style={styles.billCardNumber}>
                        Credit Card-9685
                      </Text>
                    </View>
                    <Text style={styles.billDue}>
                      ₹1200 due on Wed, 25 Jan
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.payButton}>
                    <Text style={styles.payButtonText}>Pay</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Guide Section */}
              <View style={styles.section}>
                <View style={styles.guideCard}>
                  <View style={styles.iconCircle}>
                    <FileText size={20} color={colors.primary} />
                  </View>
                  <View style={styles.guideContent}>
                    <Text style={styles.guideTitle}>
                      WaveX guide to effortless credit card bill payments
                    </Text>
                    <Text style={styles.guideSubtitle}>
                      Learn how to pay your bills quickly and securely
                    </Text>
                  </View>
                </View>
              </View>

              {/* Upcoming Bill */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Upcoming Bill</Text>
                  <TouchableOpacity>
                    <Text style={styles.viewAllButton}>View All</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.upcomingBillCard}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>N</Text>
                  </View>
                  <View style={styles.upcomingBillContent}>
                    <Text style={styles.upcomingBillName}>Nikhil</Text>
                    <Text style={styles.upcomingBillPhone}>8653009116</Text>
                    <Text style={styles.upcomingBillExpiry}>
                      Plan of ₹1299 expires on 12 Nov 2024
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {searchQuery && !showCreditCardResults && (
            <View style={styles.emptyState}>
              <Text style={styles.noResultsText}>
                No results found for "{searchQuery}"
              </Text>
              <Text style={styles.noResultsHint}>
                Try searching for "credit card bill", "mobile recharge", or other
                services
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingTop: spacing.xl,
    gap: spacing.sm,
  },
  backButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  searchIcon: {
    marginRight: spacing.xs,
  },
  searchInput: {
    flex: 1,
    color: colors.white,
    fontSize: fontSize.md,
    paddingVertical: spacing.sm,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 2,
    paddingHorizontal: spacing.lg,
  },
  emptyText: {
    color: colors.textLight,
    fontSize: fontSize.md,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  resultsContainer: {
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    fontWeight: '600',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  viewAllButton: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '600',
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.primary}1A`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  suggestionSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: 2,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  serviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  serviceTitle: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.text,
  },
  serviceSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: 2,
  },
  billCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  billContent: {
    flex: 1,
  },
  billHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  billCardNumber: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.text,
  },
  billDue: {
    fontSize: fontSize.xs,
    color: colors.destructive,
    fontWeight: '500',
  },
  payButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.xxl,
  },
  payButtonText: {
    color: colors.white,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  guideCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  guideContent: {
    flex: 1,
  },
  guideTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  guideSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textLight,
  },
  upcomingBillCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: 'bold',
  },
  upcomingBillContent: {
    flex: 1,
  },
  upcomingBillName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  upcomingBillPhone: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: 2,
  },
  upcomingBillExpiry: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
  noResultsText: {
    color: colors.textLight,
    fontSize: fontSize.md,
    textAlign: 'center',
  },
  noResultsHint: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

export default SearchDialog;
