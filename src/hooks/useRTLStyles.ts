import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TextStyle } from 'react-native';
import { FONTS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';

export const useRTLStyles = () => {
  const { i18n } = useTranslation();
  const { isRTL } = useLanguage();

  const textStyles = useMemo(() => {
    const baseStyles: TextStyle = {
      writingDirection: isRTL ? 'rtl' : 'ltr',
      textAlign: isRTL ? 'right' : 'left',
    };

    // Use Urdu fonts and sizes when language is Urdu
    if (i18n.language === 'ur') {
      return {
        ...baseStyles,
        fontFamily: FONTS.urdu.regular,
      };
    }

    return baseStyles;
  }, [isRTL, i18n.language]);

  const getTextStyle = (size: keyof typeof FONTS.sizes = 'base', weight: 'regular' | 'medium' | 'bold' = 'regular'): TextStyle => {
    const fontSize = i18n.language === 'ur' ? FONTS.urduSizes[size] : FONTS.sizes[size];
    const lineHeight = i18n.language === 'ur' ? FONTS.urduLineHeights[size] : FONTS.lineHeights[size];
    
    let fontFamily = FONTS.regular;
    if (i18n.language === 'ur') {
      fontFamily = weight === 'bold' ? FONTS.urdu.bold : 
                   weight === 'medium' ? FONTS.urdu.medium : 
                   FONTS.urdu.regular;
    } else {
      fontFamily = weight === 'bold' ? FONTS.bold : 
                   weight === 'medium' ? FONTS.medium : 
                   FONTS.regular;
    }

    return {
      ...textStyles,
      fontSize,
      lineHeight,
      fontFamily,
      fontWeight: weight === 'bold' ? 'bold' : weight === 'medium' ? '600' : 'normal',
    };
  };

  const containerStyles = useMemo(() => ({
    flexDirection: isRTL ? 'row-reverse' : 'row',
  }), [isRTL]);

  return {
    textStyles,
    getTextStyle,
    containerStyles,
    isRTL,
  };
};

export default useRTLStyles;