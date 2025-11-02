import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Hand } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';

const QuickScanSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.scanFrame}>
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
        
        <View style={styles.content}>
          <Text style={styles.title}>Quick Scan</Text>
          <Text style={styles.subtitle}>To Pay</Text>
          <View style={styles.iconContainer}>
            <Hand size={32} color={colors.white} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    marginTop: -1,
  },
  scanFrame: {
    backgroundColor: 'rgba(99, 102, 241, 0.6)',
    borderRadius: borderRadius.xxl,
    padding: 48,
    borderWidth: 2,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderColor: colors.accent,
    borderWidth: 4,
  },
  topLeft: {
    top: 16,
    left: 16,
    borderBottomWidth: 0,
    borderRightWidth: 0,
    borderTopLeftRadius: 16,
  },
  topRight: {
    top: 16,
    right: 16,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderTopRightRadius: 16,
  },
  bottomLeft: {
    bottom: 16,
    left: 16,
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomLeftRadius: 16,
  },
  bottomRight: {
    bottom: 16,
    right: 16,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderBottomRightRadius: 16,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.xl,
    color: colors.white,
    marginBottom: spacing.md,
  },
  iconContainer: {
    marginTop: spacing.sm,
  },
});

export default QuickScanSection;
