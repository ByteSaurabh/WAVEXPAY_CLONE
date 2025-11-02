import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, Sparkles } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const PromoSection = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.accent, 'rgba(245, 158, 11, 0.8)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.card}
      >
        <View style={styles.bubble1} />
        <View style={styles.bubble2} />
        
        <View style={styles.content}>
          <View style={styles.iconBox}>
            <CreditCard size={32} color={colors.white} />
          </View>
          <View style={styles.textContainer}>
            <View style={styles.titleRow}>
              <Sparkles size={16} color={colors.white} />
              <Text style={styles.title}>Get up to ₹500 cashback</Text>
            </View>
            <Text style={styles.subtitle}>
              on your first ever Credit Card Bill payment with Wavexpay
            </Text>
          </View>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Pay Now</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  bubble1: {
    position: 'absolute',
    top: -64,
    right: -64,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  bubble2: {
    position: 'absolute',
    bottom: -48,
    left: -48,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    zIndex: 10,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  title: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.white,
  },
  subtitle: {
    fontSize: fontSize.xs,
    color: colors.white,
    opacity: 0.9,
    lineHeight: 16,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
  },
  buttonText: {
    color: colors.white,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
});

export default PromoSection;
