import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Dimensions,
    FlatList,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import LanguageSelector from '../../components/common/LanguageSelector';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useLanguage } from '../../context/LanguageContext';
import { useRTLStyles } from '../../hooks/useRTLStyles';
import { useAppSelector } from '../../store';

const { width } = Dimensions.get('window');

// Agricultural product categories - will be translated dynamically
const getAgriculturalCategories = (t: any) => [
  { id: '1', name: t('products.categories.seeds'), icon: 'leaf-outline', color: COLORS.categories.seeds },
  { id: '2', name: t('products.categories.fertilizers'), icon: 'flask-outline', color: COLORS.categories.fertilizers },
  { id: '3', name: t('products.categories.pesticides'), icon: 'bug-outline', color: COLORS.categories.pesticides },
  { id: '4', name: t('products.categories.equipment'), icon: 'build-outline', color: COLORS.categories.equipment },
  { id: '5', name: t('navigation.services'), icon: 'people-outline', color: COLORS.categories.services },
];

// Mock agricultural products
const agriculturalProducts = [
  {
    id: '1',
    name: 'Premium Wheat Seeds',
    description: 'High-yield drought resistant wheat variety suitable for all soil types',
    price: 120.00,
    originalPrice: 140.00,
    rating: 4.8,
    reviews: 89,
    category: 'Seeds',
    brand: 'AgriGrow',
    unit: 'per kg',
    inStock: true,
    features: ['Disease Resistant', 'High Yield', 'Drought Tolerant'],
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
  },
  {
    id: '2',
    name: 'Organic NPK Fertilizer',
    description: 'Complete nutrition for crops with 16-16-16 NPK ratio',
    price: 850.00,
    rating: 4.6,
    reviews: 124,
    category: 'Fertilizers',
    brand: 'BioFert',
    unit: 'per 50kg bag',
    inStock: true,
    features: ['Organic Certified', 'Slow Release', 'Soil Friendly'],
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
  },
  {
    id: '3',
    name: 'Advanced Pesticide Spray',
    description: 'Broad spectrum insecticide for effective pest control',
    price: 450.00,
    rating: 4.4,
    reviews: 67,
    category: 'Pesticides',
    brand: 'CropGuard',
    unit: 'per litre',
    inStock: true,
    features: ['Broad Spectrum', 'Safe Formula', 'Quick Action'],
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
  },
];

// Agricultural services - will be translated dynamically
const getAgriculturalServices = (t: any) => [
  {
    id: '1',
    titleKey: 'services.field_consultation.title',
    descriptionKey: 'services.field_consultation.description',
    durationKey: 'services.field_consultation.duration',
    icon: 'location-outline',
    price: 500,
    color: COLORS.categories.fieldVisit,
  },
  {
    id: '2',
    titleKey: 'services.crop_diagnostics.title',
    descriptionKey: 'services.crop_diagnostics.description',
    durationKey: 'services.crop_diagnostics.duration',
    icon: 'camera-outline',
    price: 200,
    color: COLORS.categories.diagnostics,
  },
  {
    id: '3',
    titleKey: 'services.soil_testing.title',
    descriptionKey: 'services.soil_testing.description',
    durationKey: 'services.soil_testing.duration',
    icon: 'flask-outline',
    price: 300,
    color: COLORS.secondary,
  },
];

const AgriHomeScreen = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { getTextStyle } = useRTLStyles();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const user = useAppSelector((state) => state.auth.user);

  // Get translated services and categories
  const agriculturalServices = getAgriculturalServices(t);
  const agriculturalCategories = getAgriculturalCategories(t);

  // RTL layout is handled in LanguageContext

  // Filter products based on search query and selected category
  const filteredProducts = agriculturalProducts.filter(product => {
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === null || 
      product.category === agriculturalCategories.find(cat => cat.id === selectedCategory)?.name;
    
    return matchesSearch && matchesCategory;
  });

  const CategoryCard = ({ category }: { category: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryCard,
        selectedCategory === category.id && styles.categoryCardActive,
      ]}
      onPress={() => setSelectedCategory(
        selectedCategory === category.id ? null : category.id
      )}
    >
      <LinearGradient
        colors={
          selectedCategory === category.id
            ? [category.color, category.color + '80']
            : [COLORS.gray[100], COLORS.gray[50]]
        }
        style={styles.categoryCardGradient}
      >
        <Ionicons
          name={category.icon as any}
          size={24}
          color={selectedCategory === category.id ? COLORS.white : category.color}
        />
        <Text
          style={[
            styles.categoryText,
            selectedCategory === category.id && styles.categoryTextActive,
          ]}
        >
          {category.name}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const ProductCard = ({ product }: { product: any }) => (
    <TouchableOpacity style={styles.productCard}>
      <View style={styles.productImageContainer}>
        <View style={styles.productImagePlaceholder}>
          <Ionicons 
            name={agriculturalCategories.find(cat => cat.name === product.category)?.icon as any || 'leaf'} 
            size={32} 
            color={agriculturalCategories.find(cat => cat.name === product.category)?.color || COLORS.primary} 
          />
        </View>
        {product.originalPrice && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.productContent}>
        <Text style={[styles.productBrand, isRTL && styles.rtlText]}>{product.brand}</Text>
        <Text style={[styles.productName, isRTL && styles.rtlText]} numberOfLines={2}>{product.name}</Text>
        <Text style={[styles.productDescription, isRTL && styles.rtlText]} numberOfLines={2}>
          {product.description}
        </Text>
        
        <View style={styles.productFeatures}>
          {product.features.slice(0, 2).map((feature: string, index: number) => (
            <View key={index} style={styles.featureBadge}>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.productFooter}>
          <View style={[styles.priceContainer, isRTL && styles.rtlContainer]}>
            <Text style={[styles.price, isRTL && styles.rtlText]}>Rs. {product.price.toFixed(0)}</Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, isRTL && styles.rtlText]}>Rs. {product.originalPrice.toFixed(0)}</Text>
            )}
            <Text style={[styles.unit, isRTL && styles.rtlText]}>{product.unit}</Text>
          </View>
          
          <View style={[styles.ratingContainer, isRTL && styles.rtlRow]}>
            <Ionicons name="star" size={14} color={COLORS.rating} />
            <Text style={[styles.ratingText, isRTL && styles.rtlText]}>{product.rating}</Text>
            <Text style={[styles.reviewsText, isRTL && styles.rtlText]}>({product.reviews})</Text>
          </View>
        </View>
        
        <TouchableOpacity style={[styles.addToCartButton, isRTL && styles.rtlRow]}>
          <Ionicons name="bag-add" size={16} color={COLORS.white} />
          <Text style={[styles.addToCartText, isRTL && styles.rtlText]}>{t('products.add_to_cart')}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const ServiceCard = ({ service }: { service: any }) => (
    <TouchableOpacity 
      style={styles.serviceCard}
      onPress={() => {
        if (service.id === '1') {
          // Navigate to field visit screen
          console.log('Navigate to field visit screen');
        } else if (service.id === '2') {
          // Navigate to diagnostics screen
          console.log('Navigate to diagnostics screen');
        }
      }}
    >
      <LinearGradient
        colors={[service.color, service.color + '80']}
        style={[styles.serviceCardGradient, isRTL && styles.rtlRow]}
      >
        <View style={styles.serviceIcon}>
          <Ionicons name={service.icon as any} size={24} color={COLORS.white} />
        </View>
        <View style={styles.serviceContent}>
          <Text style={[styles.serviceTitle, isRTL && styles.rtlText]}>{t(service.titleKey)}</Text>
          <Text style={[styles.serviceDescription, isRTL && styles.rtlText]}>{t(service.descriptionKey)}</Text>
          <View style={[styles.serviceInfo, isRTL && styles.rtlRow]}>
            <Text style={[styles.servicePrice, isRTL && styles.rtlText]}>Rs. {service.price}</Text>
            <Text style={[styles.serviceDuration, isRTL && styles.rtlText]}>{t(service.durationKey)}</Text>
          </View>
        </View>
        <Ionicons name={isRTL ? "chevron-back" : "chevron-forward"} size={20} color={COLORS.white} />
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" translucent={false} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
          style={styles.header}
        >
          <View style={[styles.headerTop, isRTL && styles.rtlRow]}>
            <View style={isRTL ? styles.rtlContainer : {}}>
              <Text style={[styles.welcomeText, getTextStyle('lg', 'bold'), isRTL && styles.rtlText]}>
                {t('home.welcome_message')}
              </Text>
              <Text style={[styles.userNameText, isRTL && styles.rtlText]}>
                {user?.name || t('common.welcome')}
              </Text>
            </View>
            
            <View style={styles.headerActions}>
              <LanguageSelector style={styles.languageSelector} />
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="person-circle-outline" size={28} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.headerSubtitle, isRTL && styles.rtlText]}>
            {t('home.tagline')}
          </Text>
        </LinearGradient>

        {/* Search Bar */}
        <View style={[styles.searchContainer, isRTL && styles.rtlRow]}>
          <View style={[styles.searchBar, isRTL && styles.rtlRow]}>
            <Ionicons name="search-outline" size={20} color={COLORS.gray[500]} />
            <TextInput
              style={[styles.searchInput, isRTL && styles.rtlText]}
              placeholder={t('products.search_placeholder')}
              placeholderTextColor={COLORS.gray[400]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={COLORS.gray[500]} />
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity style={styles.filterButton}>
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryDark]}
              style={styles.filterButtonGradient}
            >
              <Ionicons name="options-outline" size={20} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Quick Services */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('products.expert_services')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.servicesList}>
              {agriculturalServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('products.product_categories')}</Text>
          <FlatList
            data={agriculturalCategories}
            renderItem={({ item }) => <CategoryCard category={item} />}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('products.quality_products')}</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>{t('products.see_all')}</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={filteredProducts}
            renderItem={({ item }) => (
              <View style={styles.productCardContainer}>
                <ProductCard product={item} />
              </View>
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
          />
        </View>

        {/* Weather & Tips Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t('products.todays_farming_tips')}</Text>
          
          <View style={styles.tipsCard}>
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentLight]}
              style={[styles.tipsGradient, isRTL && styles.rtlRow]}
            >
              <View style={styles.tipsIconContainer}>
                <Ionicons name="sunny-outline" size={24} color={COLORS.white} />
              </View>
              <View style={styles.tipsContent}>
                <Text style={[styles.tipsTitle, isRTL && styles.rtlText]}>{t('products.perfect_weather_spraying')}</Text>
                <Text style={[styles.tipsText, isRTL && styles.rtlText]}>
                  {t('products.weather_tip_description')}
                </Text>
              </View>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.base,
  },
  welcomeText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.white,
    opacity: 0.9,
  },
  userNameText: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.white,
    opacity: 0.9,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.base,
    marginTop: -SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING.base,
    height: 50,
    ...SHADOWS.base,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sizes.base,
    color: COLORS.text.primary,
  },
  filterButton: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.base,
  },
  filterButtonGradient: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.base,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.base,
  },
  seeAllText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.primary,
    fontWeight: '600',
  },
  servicesList: {
    paddingHorizontal: SPACING.base,
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  serviceCard: {
    width: width * 0.8,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  serviceCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 8,
  },
  serviceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  servicePrice: {
    fontSize: FONTS.sizes.sm,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  serviceDuration: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.white,
    opacity: 0.8,
  },
  categoriesList: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
  },
  categoryCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  categoryCardActive: {
    ...SHADOWS.base,
  },
  categoryCardGradient: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    minWidth: 80,
    gap: 4,
  },
  categoryText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  productsList: {
    paddingHorizontal: SPACING.base,
    gap: SPACING.sm,
  },
  productCardContainer: {
    width: width * 0.75,
  },
  productCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    ...SHADOWS.md,
    overflow: 'hidden',
  },
  productImageContainer: {
    position: 'relative',
    height: 120,
  },
  productImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  discountText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  productContent: {
    padding: SPACING.base,
  },
  productBrand: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.tertiary,
    marginBottom: 2,
  },
  productName: {
    fontSize: FONTS.sizes.base,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  productDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
    lineHeight: 18,
  },
  productFeatures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: SPACING.sm,
  },
  featureBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  featureText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: '500',
  },
  productFooter: {
    marginBottom: SPACING.sm,
  },
  priceContainer: {
    marginBottom: 4,
  },
  price: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.tertiary,
    textDecorationLine: 'line-through',
    marginLeft: SPACING.xs,
  },
  unit: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.tertiary,
    marginLeft: SPACING.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  reviewsText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.tertiary,
  },
  addToCartButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    gap: SPACING.xs,
  },
  addToCartText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.white,
  },
  tipsCard: {
    marginHorizontal: SPACING.base,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  tipsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  tipsIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipsContent: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  tipsText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.white,
    opacity: 0.9,
    lineHeight: 20,
  },
  rtlRow: {
    flexDirection: 'row-reverse',
  },
  rtlContainer: {
    alignItems: 'flex-end',
  },
  rtlText: {
    textAlign: 'right',
  },
  languageSelector: {
    minWidth: 100,
    marginRight: SPACING[2],
  },
});

export default AgriHomeScreen;