import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { User, Search, Wallet, Bell } from 'lucide-react-native';
import { colors, spacing, fontSize } from '../constants/theme';
import SearchDialog from './SearchDialog';

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <View style={styles.header}>
        <View style={styles.container}>
          <View style={styles.leftSection}>
            <View style={styles.avatar}>
              <User size={20} color={colors.white} />
            </View>
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Location</Text>
              <Text style={styles.locationText}>B-297, New Ashok Nagar</Text>
            </View>
          </View>
          <View style={styles.rightSection}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => setSearchOpen(true)}
            >
              <Search size={20} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Wallet size={20} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Bell size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: fontSize.xs,
    color: colors.white,
    opacity: 0.9,
  },
  locationText: {
    fontSize: fontSize.sm,
    color: colors.white,
    fontWeight: '500',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconButton: {
    padding: spacing.sm,
  },
});

export default Header;
