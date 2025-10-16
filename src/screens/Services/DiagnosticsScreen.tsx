import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import CustomButton from '../../components/common/CustomButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

interface DiagnosticService {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  features: string[];
}

const DiagnosticsScreen: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const diagnosticServices: DiagnosticService[] = [
    {
      id: 'pest-identification',
      title: 'Pest Identification',
      description: 'Upload photos of pests for instant identification and treatment recommendations',
      icon: 'bug-outline',
      color: COLORS.categories.pesticides,
      features: ['Instant pest recognition', 'Treatment recommendations', 'Prevention tips', 'Severity assessment']
    },
    {
      id: 'disease-detection',
      title: 'Disease Detection',
      description: 'Analyze crop diseases through AI-powered image recognition',
      icon: 'medical-outline',
      color: COLORS.accent,
      features: ['Disease identification', 'Fungicide suggestions', 'Spread prevention', 'Recovery timeline']
    },
    {
      id: 'soil-analysis',
      title: 'Soil Testing',
      description: 'Comprehensive soil health analysis and nutrient recommendations',
      icon: 'earth-outline',
      color: COLORS.secondary,
      features: ['Nutrient analysis', 'pH level testing', 'Fertilizer recommendations', 'Soil improvement tips']
    },
    {
      id: 'crop-health',
      title: 'Crop Health Assessment',
      description: 'Overall plant health evaluation and growth optimization',
      icon: 'leaf-outline',
      color: COLORS.primary,
      features: ['Growth stage analysis', 'Nutrition assessment', 'Yield prediction', 'Optimization tips']
    },
  ];

  const handleImageUpload = () => {
    // Simulate image upload
    Alert.alert(
      'Upload Image',
      'Choose image source',
      [
        { text: 'Camera', onPress: () => simulateImageUpload('camera') },
        { text: 'Gallery', onPress: () => simulateImageUpload('gallery') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const simulateImageUpload = (source: string) => {
    // Simulate image selection
    setUploadedImage('https://via.placeholder.com/300x200');
    console.log(`Image uploaded from ${source}`);
  };

  const handleAnalyze = () => {
    if (!selectedService) {
      Alert.alert('Error', 'Please select a diagnostic service');
      return;
    }

    if (!uploadedImage) {
      Alert.alert('Error', 'Please upload an image for analysis');
      return;
    }

    Alert.alert(
      'Analysis Started',
      'Your image is being analyzed. Results will be available in a few minutes.',
      [{ text: 'OK', onPress: () => console.log('Analysis started') }]
    );
  };

  const ServiceCard = ({ service }: { service: DiagnosticService }) => (
    <TouchableOpacity
      style={[
        styles.serviceCard,
        selectedService === service.id && styles.serviceCardSelected
      ]}
      onPress={() => setSelectedService(service.id)}
    >
      <LinearGradient
        colors={selectedService === service.id ? [service.color, service.color + '80'] : [COLORS.white, COLORS.white]}
        style={styles.serviceCardGradient}
      >
        <View style={styles.serviceHeader}>
          <View style={[
            styles.serviceIcon,
            { backgroundColor: selectedService === service.id ? COLORS.white : service.color + '20' }
          ]}>
            <Ionicons 
              name={service.icon} 
              size={32} 
              color={selectedService === service.id ? service.color : service.color} 
            />
          </View>
          <Text style={[
            styles.serviceTitle,
            { color: selectedService === service.id ? COLORS.white : COLORS.text.primary }
          ]}>
            {service.title}
          </Text>
        </View>
        
        <Text style={[
          styles.serviceDescription,
          { color: selectedService === service.id ? COLORS.white : COLORS.text.secondary }
        ]}>
          {service.description}
        </Text>

        <View style={styles.featuresList}>
          {service.features.slice(0, 2).map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons 
                name="checkmark-circle" 
                size={16} 
                color={selectedService === service.id ? COLORS.white : COLORS.success} 
              />
              <Text style={[
                styles.featureText,
                { color: selectedService === service.id ? COLORS.white : COLORS.text.tertiary }
              ]}>
                {feature}
              </Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="AI Diagnostics" subtitle="Smart crop & soil analysis" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={[COLORS.categories.diagnostics, COLORS.categories.diagnostics + 'CC']}
          style={styles.headerCard}
        >
          <View style={styles.headerContent}>
            <Ionicons name="camera" size={40} color={COLORS.white} />
            <Text style={styles.headerTitle}>AI-Powered Analysis</Text>
            <Text style={styles.headerSubtitle}>
              Upload photos for instant crop health diagnosis
            </Text>
          </View>
        </LinearGradient>

        {/* Service Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Diagnostic Service</Text>
          
          <View style={styles.servicesGrid}>
            {diagnosticServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </View>
        </View>

        {/* Image Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Image</Text>
          
          <TouchableOpacity style={styles.uploadArea} onPress={handleImageUpload}>
            {uploadedImage ? (
              <View style={styles.uploadedImageContainer}>
                <Image source={{ uri: uploadedImage }} style={styles.uploadedImage} />
                <TouchableOpacity style={styles.changeImageButton} onPress={handleImageUpload}>
                  <Ionicons name="camera" size={16} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Ionicons name="cloud-upload-outline" size={48} color={COLORS.text.tertiary} />
                <Text style={styles.uploadText}>Tap to upload image</Text>
                <Text style={styles.uploadSubtext}>
                  Take a clear photo of the affected area
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Analysis Button */}
        <View style={styles.section}>
          <CustomButton
            title="Analyze Image"
            onPress={handleAnalyze}
            disabled={!selectedService || !uploadedImage}
            style={styles.analyzeButton}
          />
        </View>

        {/* Recent Diagnoses */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Diagnoses</Text>
          
          <View style={styles.historyCard}>
            <View style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Ionicons name="bug" size={20} color={COLORS.categories.pesticides} />
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Aphid Infestation</Text>
                <Text style={styles.historyDate}>2 days ago</Text>
              </View>
              <TouchableOpacity style={styles.historyAction}>
                <Ionicons name="chevron-forward" size={20} color={COLORS.text.tertiary} />
              </TouchableOpacity>
            </View>

            <View style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Ionicons name="medical" size={20} color={COLORS.accent} />
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Leaf Rust Disease</Text>
                <Text style={styles.historyDate}>1 week ago</Text>
              </View>
              <TouchableOpacity style={styles.historyAction}>
                <Ionicons name="chevron-forward" size={20} color={COLORS.text.tertiary} />
              </TouchableOpacity>
            </View>

            <View style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Ionicons name="earth" size={20} color={COLORS.secondary} />
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historyTitle}>Soil pH Analysis</Text>
                <Text style={styles.historyDate}>2 weeks ago</Text>
              </View>
              <TouchableOpacity style={styles.historyAction}>
                <Ionicons name="chevron-forward" size={20} color={COLORS.text.tertiary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  headerCard: {
    margin: SPACING[4],
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  headerContent: {
    padding: SPACING[6],
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SPACING[3],
    marginBottom: SPACING[2],
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  section: {
    padding: SPACING[4],
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING[4],
  },
  servicesGrid: {
    gap: SPACING[3],
  },
  serviceCard: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  serviceCardSelected: {
    ...SHADOWS.lg,
  },
  serviceCardGradient: {
    padding: SPACING[4],
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING[3],
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  serviceTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    flex: 1,
  },
  serviceDescription: {
    fontSize: FONTS.sizes.sm,
    marginBottom: SPACING[3],
    lineHeight: 20,
  },
  featuresList: {
    gap: SPACING[2],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: FONTS.sizes.xs,
    marginLeft: SPACING[2],
    flex: 1,
  },
  uploadArea: {
    backgroundColor: COLORS.surfaceSecondary,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    borderRadius: RADIUS.lg,
    padding: SPACING[8],
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  uploadedImageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: RADIUS.md,
  },
  changeImageButton: {
    position: 'absolute',
    top: SPACING[2],
    right: SPACING[2],
    backgroundColor: COLORS.primary,
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.text.secondary,
    marginTop: SPACING[3],
  },
  uploadSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.tertiary,
    marginTop: SPACING[1],
    textAlign: 'center',
  },
  analyzeButton: {
    marginVertical: SPACING[2],
  },
  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING[4],
    ...SHADOWS.sm,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING[3],
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  historyContent: {
    flex: 1,
  },
  historyTitle: {
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  historyDate: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.tertiary,
    marginTop: SPACING[0.5],
  },
  historyAction: {
    padding: SPACING[2],
  },
});

export default DiagnosticsScreen;