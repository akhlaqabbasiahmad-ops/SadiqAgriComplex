import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import CustomButton from '../../components/common/CustomButton';
import ScreenHeader from '../../components/common/ScreenHeader';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

interface FieldVisitRequest {
  farmLocation: string;
  farmSize: string;
  cropType: string;
  visitPurpose: string;
  preferredDate: string;
  contactNumber: string;
  additionalNotes: string;
}

const FieldVisitScreen: React.FC = () => {
  const [formData, setFormData] = useState<FieldVisitRequest>({
    farmLocation: '',
    farmSize: '',
    cropType: '',
    visitPurpose: '',
    preferredDate: '',
    contactNumber: '',
    additionalNotes: '',
  });

  const visitPurposes = [
    { id: 'soil-analysis', title: 'Soil Analysis', icon: 'earth-outline' as const },
    { id: 'pest-control', title: 'Pest Control Assessment', icon: 'bug-outline' as const },
    { id: 'crop-consultation', title: 'Crop Consultation', icon: 'leaf-outline' as const },
    { id: 'irrigation-setup', title: 'Irrigation Setup', icon: 'water-outline' as const },
    { id: 'fertilizer-plan', title: 'Fertilizer Planning', icon: 'flask-outline' as const },
    { id: 'harvest-guidance', title: 'Harvest Guidance', icon: 'calendar-outline' as const },
  ];

  const handleSubmit = () => {
    if (!formData.farmLocation || !formData.cropType || !formData.visitPurpose) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Field Visit Scheduled',
      'Your field visit request has been submitted. Our expert will contact you within 24 hours to confirm the appointment.',
      [{ text: 'OK', onPress: () => console.log('Field visit scheduled') }]
    );
  };

  const updateFormData = (key: keyof FieldVisitRequest, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Schedule Field Visit" showBackButton />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
          style={styles.headerCard}
        >
          <View style={styles.headerContent}>
            <Ionicons name="location" size={32} color={COLORS.white} />
            <Text style={styles.headerTitle}>Expert Field Visit</Text>
            <Text style={styles.headerSubtitle}>
              Get personalized agricultural consultation at your farm
            </Text>
          </View>
        </LinearGradient>

        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Farm Details</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Farm Location *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.farmLocation}
              onChangeText={(value) => updateFormData('farmLocation', value)}
              placeholder="Enter your farm address"
              placeholderTextColor={COLORS.text.tertiary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Farm Size (Acres)</Text>
            <TextInput
              style={styles.textInput}
              value={formData.farmSize}
              onChangeText={(value) => updateFormData('farmSize', value)}
              placeholder="e.g., 5 acres"
              placeholderTextColor={COLORS.text.tertiary}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Crop Type *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.cropType}
              onChangeText={(value) => updateFormData('cropType', value)}
              placeholder="e.g., Wheat, Rice, Cotton"
              placeholderTextColor={COLORS.text.tertiary}
            />
          </View>

          <Text style={styles.sectionTitle}>Visit Purpose</Text>
          
          <View style={styles.purposeGrid}>
            {visitPurposes.map((purpose) => (
              <TouchableOpacity
                key={purpose.id}
                style={[
                  styles.purposeCard,
                  formData.visitPurpose === purpose.id && styles.purposeCardSelected
                ]}
                onPress={() => updateFormData('visitPurpose', purpose.id)}
              >
                <Ionicons 
                  name={purpose.icon} 
                  size={24} 
                  color={formData.visitPurpose === purpose.id ? COLORS.white : COLORS.primary} 
                />
                <Text style={[
                  styles.purposeTitle,
                  formData.visitPurpose === purpose.id && styles.purposeTitleSelected
                ]}>
                  {purpose.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Preferred Date</Text>
            <TextInput
              style={styles.textInput}
              value={formData.preferredDate}
              onChangeText={(value) => updateFormData('preferredDate', value)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={COLORS.text.tertiary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Contact Number</Text>
            <TextInput
              style={styles.textInput}
              value={formData.contactNumber}
              onChangeText={(value) => updateFormData('contactNumber', value)}
              placeholder="+92 300 1234567"
              placeholderTextColor={COLORS.text.tertiary}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Additional Notes</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={formData.additionalNotes}
              onChangeText={(value) => updateFormData('additionalNotes', value)}
              placeholder="Any specific concerns or requirements..."
              placeholderTextColor={COLORS.text.tertiary}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <CustomButton
            title="Schedule Field Visit"
            onPress={handleSubmit}
            style={styles.submitButton}
          />

          {/* Service Features */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>What&apos;s Included</Text>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.featureText}>Expert agricultural consultation</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.featureText}>Detailed soil and crop assessment</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.featureText}>Customized treatment recommendations</Text>
            </View>
            
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.featureText}>Follow-up support and guidance</Text>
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
    marginTop: SPACING[2],
    marginBottom: SPACING[2],
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  formContainer: {
    padding: SPACING[4],
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING[4],
    marginTop: SPACING[4],
  },
  inputGroup: {
    marginBottom: SPACING[4],
  },
  inputLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text.secondary,
    marginBottom: SPACING[2],
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING[4],
    fontSize: FONTS.sizes.base,
    color: COLORS.text.primary,
    backgroundColor: COLORS.white,
  },
  textArea: {
    height: 100,
  },
  purposeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING[4],
  },
  purposeCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SPACING[4],
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    marginBottom: SPACING[3],
    ...SHADOWS.sm,
  },
  purposeCardSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  purposeTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text.primary,
    textAlign: 'center',
    marginTop: SPACING[2],
  },
  purposeTitleSelected: {
    color: COLORS.white,
  },
  submitButton: {
    marginTop: SPACING[6],
    marginBottom: SPACING[6],
  },
  featuresContainer: {
    backgroundColor: COLORS.surfaceSecondary,
    padding: SPACING[4],
    borderRadius: RADIUS.md,
    marginTop: SPACING[4],
  },
  featuresTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SPACING[4],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING[3],
  },
  featureText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.text.secondary,
    marginLeft: SPACING[3],
    flex: 1,
  },
});

export default FieldVisitScreen;