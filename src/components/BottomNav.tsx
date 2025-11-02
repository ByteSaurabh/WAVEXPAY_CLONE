import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, ScanLine, History } from 'lucide-react-native';
import { colors, spacing, fontSize, borderRadius } from '../constants/theme';
import QRScanner from './QRScanner';

const BottomNav = () => {
  const [scannerOpen, setScannerOpen] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity style={styles.navItem}>
          <Home size={24} color={colors.white} />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.centerButton}
          onPress={() => setScannerOpen(true)}
        >
          <View style={styles.centerIconBox}>
            <ScanLine size={28} color={colors.white} />
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <History size={24} color={colors.white} />
          <Text style={styles.navText}>History</Text>
        </TouchableOpacity>
      </View>
      
      <QRScanner open={scannerOpen} onOpenChange={setScannerOpen} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  navItem: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  navText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: colors.white,
  },
  centerButton: {
    marginTop: -spacing.sm,
  },
  centerIconBox: {
    width: 56,
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BottomNav;
