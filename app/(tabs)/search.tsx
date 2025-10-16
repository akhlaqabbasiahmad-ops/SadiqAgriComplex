import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  I18nManager,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomButton from '../../src/components/common/CustomButton';
import LanguageSelector from '../../src/components/common/LanguageSelector';
import ScreenHeader from '../../src/components/common/ScreenHeader';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../src/constants/theme';
import { useLanguage } from '../../src/context/LanguageContext';

// Agricultural Services Data
const agriculturalServices = [
  {
    id: '1',
    title: 'Field Consultation',
    description: 'Expert agricultural advice at your farm',
    icon: 'location-outline' as const,
    price: 500,
    duration: '2-3 hours',
    color: '#F59E0B',
    features: ['Soil assessment', 'Crop guidance', 'Problem diagnosis', 'Treatment plan']
  },
  {
    id: '2',
    title: 'Crop Diagnostics',
    description: 'AI-powered disease and pest identification',
    icon: 'camera-outline' as const,
    price: 200,
    duration: 'Instant',
    color: '#8B5CF6',
    features: ['Disease detection', 'Pest identification', 'Treatment recommendations', 'Expert review']
  },
  {
    id: '3',
    title: 'Soil Testing',
    description: 'Complete soil health analysis',
    icon: 'flask-outline' as const,
    price: 300,
    duration: '1-2 days',
    color: COLORS.secondary,
    features: ['Nutrient analysis', 'pH testing', 'Organic matter', 'Recommendations']
  },
  {
    id: '4',
    title: 'Irrigation Planning',
    description: 'Water management system design',
    icon: 'water-outline' as const,
    price: 800,
    duration: '3-4 hours',
    color: COLORS.accent,
    features: ['Water audit', 'System design', 'Cost estimation', 'Installation guide']
  },
  {
    id: '5',
    title: 'Crop Planning',
    description: 'Seasonal crop selection and planning',
    icon: 'calendar-outline' as const,
    price: 400,
    duration: '1-2 hours',
    color: COLORS.primary,
    features: ['Season planning', 'Crop selection', 'Market analysis', 'Profit estimation']
  },
  {
    id: '6',
    title: 'Equipment Rental',
    description: 'Agricultural machinery on rent',
    icon: 'build-outline' as const,
    price: 1200,
    duration: 'Per day',
    color: '#64748B',
    features: ['Tractors', 'Harvesters', 'Tillers', 'Sprayers']
  },
];

const quickActions = [
  { id: '1', title: 'Emergency Help', icon: 'call-outline' as const, color: COLORS.error },
  { id: '2', title: 'Weather Forecast', icon: 'sunny-outline' as const, color: COLORS.accent },
  { id: '3', title: 'Market Prices', icon: 'trending-up-outline' as const, color: COLORS.success },
  { id: '4', title: 'Schemes', icon: 'document-outline' as const, color: '#10B981' },
];

const serviceCategories = [
  { id: '1', name: 'Consultation', icon: 'people-outline' as const },
  { id: '2', name: 'Testing', icon: 'flask-outline' as const },
  { id: '3', name: 'Planning', icon: 'map-outline' as const },
  { id: '4', name: 'Equipment', icon: 'build-outline' as const },
];

export default function ServicesScreen() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Set RTL layout
  React.useEffect(() => {
    I18nManager.forceRTL(isRTL);
  }, [isRTL]);

  const ServiceCard = ({ service }: { service: any }) => (
    <TouchableOpacity style={styles.serviceCard}>
      <LinearGradient
        colors={[service.color, service.color + '80']}
        style={styles.serviceGradient}
      >
        <View style={styles.serviceHeader}>
          <View style={styles.serviceIcon}>
            <Ionicons name={service.icon} size={28} color={COLORS.white} />
          </View>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.serviceDescription}>{service.description}</Text>
          </View>
          <View style={styles.servicePricing}>
            <Text style={styles.servicePrice}>Rs. {service.price}</Text>
            <Text style={styles.serviceDuration}>{service.duration}</Text>
          </View>
        </View>
        
        <View style={styles.serviceFeatures}>
          {service.features.slice(0, 2).map((feature: string, index: number) => (
            <View key={index} style={styles.featureTag}>
              <Ionicons name="checkmark-circle" size={14} color={COLORS.white} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
        
        <CustomButton
          title="Book Now"
          onPress={() => console.log(`Booking ${service.title}`)}
          style={styles.bookButton}
        />
      </LinearGradient>
    </TouchableOpacity>
  );

  const QuickActionCard = ({ action }: { action: any }) => (
    <TouchableOpacity style={styles.quickActionCard}>
      <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
        <Ionicons name={action.icon} size={24} color={action.color} />
      </View>
      <Text style={styles.quickActionTitle}>{action.title}</Text>
    </TouchableOpacity>
  );

  const CategoryChip = ({ category }: { category: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        selectedCategory === category.id && styles.categoryChipActive
      ]}
      onPress={() => setSelectedCategory(
        selectedCategory === category.id ? null : category.id
      )}
    >
      <Ionicons 
        name={category.icon} 
        size={16} 
        color={selectedCategory === category.id ? COLORS.white : COLORS.primary} 
      />
      <Text style={[
        styles.categoryChipText,
        selectedCategory === category.id && styles.categoryChipTextActive
      ]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  const filteredServices = selectedCategory 
    ? agriculturalServices.filter(service => {
        const categoryName = serviceCategories.find(cat => cat.id === selectedCategory)?.name.toLowerCase();
        return service.title.toLowerCase().includes(categoryName || '');
      })
    : agriculturalServices;

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title={t('services.title')}
        subtitle={t('services.subtitle')}
        gradient={true}
      />

      {/* Language Selector */}
      <View style={styles.languageContainer}>
        <LanguageSelector />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('services.quick_actions.emergency_help')}</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <QuickActionCard key={action.id} action={action} />
            ))}
          </View>
        </View>

        {/* Service Categories Filter */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('services.title')}</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {serviceCategories.map((category) => (
              <CategoryChip key={category.id} category={category} />
            ))}
          </ScrollView>
        </View>

        {/* Featured Banner */}
        <View style={styles.section}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.featuredBanner}
          >
            <View style={styles.bannerContent}>
              <Ionicons name="trophy-outline" size={32} color={COLORS.white} />
              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>Premium Service Package</Text>
                <Text style={styles.bannerSubtitle}>Get 20% off on multiple service bookings</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Services List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory ? 'Filtered Services' : 'All Services'} 
            ({filteredServices.length})
          </Text>
          
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: SPACING[6],
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING[4],
    paddingHorizontal: SPACING[4],
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING[4],
    gap: SPACING[3],
  },
  quickActionCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING[4],
    alignItems: 'center',
    width: '47%',
    ...SHADOWS.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[2],
  },
  quickActionTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text.primary,
    textAlign: 'center',
  },
  categoriesContainer: {
    paddingHorizontal: SPACING[4],
    gap: SPACING[2],
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[2],
    gap: SPACING[2],
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.primary,
  },
  categoryChipTextActive: {
    color: COLORS.white,
  },
  featuredBanner: {
    marginHorizontal: SPACING[4],
    borderRadius: RADIUS.xl,
    padding: SPACING[4],
    ...SHADOWS.lg,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[4],
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SPACING[1],
  },
  bannerSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    opacity: 0.9,
  },
  serviceCard: {
    marginHorizontal: SPACING[4],
    marginBottom: SPACING[4],
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  serviceGradient: {
    padding: SPACING[4],
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING[4],
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  serviceInfo: {
    flex: 1,
    marginRight: SPACING[3],
  },
  serviceTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SPACING[1],
  },
  serviceDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    opacity: 0.9,
    lineHeight: 20,
  },
  servicePricing: {
    alignItems: 'flex-end',
  },
  servicePrice: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  serviceDuration: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.white,
    opacity: 0.8,
  },
  serviceFeatures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING[2],
    marginBottom: SPACING[4],
  },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING[2],
    paddingVertical: SPACING[1],
    gap: SPACING[1],
  },
  featureText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.white,
    fontWeight: '500',
  },
  bookButton: {
    backgroundColor: COLORS.white,
    marginTop: SPACING[2],
  },
  bottomSpacing: {
    height: SPACING[8],
  },
  languageContainer: {
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[2],
  },
  rtlText: {
    textAlign: 'right',
  },
});