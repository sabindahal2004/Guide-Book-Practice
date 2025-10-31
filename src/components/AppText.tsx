import {StyleSheet, Text, View, TextProps} from 'react-native';
import React from 'react';
import {FONTFAMILY} from '../theme/theme';

interface AppTextProps extends TextProps {
  type?:
    | 'devanagari_black'
    | 'devanagari_bold'
    | 'devanagari_light'
    | 'devanagari_medium'
    | 'devanagari_semibold'
    | 'devanagari_regular'
    | 'devanagari_thin';
}

const AppText: React.FC<AppTextProps> = ({
  type = 'devanagari_regular',
  style,
  children,
  ...props
}) => {
  return (
    <Text style={[{fontFamily: FONTFAMILY[type]}, style]}>{children}</Text>
  );
};

export default AppText;

const styles = StyleSheet.create({});
