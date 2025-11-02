import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import QuickScanSection from '../components/QuickScanSection';
import BillReminders from '../components/BillReminders';
import MoneyTransfers from '../components/MoneyTransfers';
import PopularServices from '../components/PopularServices';
import UtilitiesSection from '../components/UtilitiesSection';
import PromoSection from '../components/PromoSection';
import AdditionalServices from '../components/AdditionalServices';
import BottomNav from '../components/BottomNav';
import { colors } from '../constants/theme';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.wrapper}>
        <Header />
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <QuickScanSection />
          <BillReminders />
          <MoneyTransfers />
          <PopularServices />
          <UtilitiesSection />
          <PromoSection />
          <AdditionalServices />
        </ScrollView>
        <BottomNav />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  wrapper: {
    flex: 1,
    position: 'relative',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
});

export default HomeScreen;
