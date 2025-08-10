import React from 'react';
import { Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
  className?: string;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  style,
  textStyle,
  disabled = false,
  className
}) => {
  const getButtonClasses = () => {
    let baseClasses = 'rounded-10 justify-center items-center py-15 px-20 mb-10';
    
    if (disabled) {
      baseClasses += ' bg-disabled-bg border-disabled-bg';
    } else if (variant === 'primary') {
      baseClasses += ' bg-primary-500';
    } else {
      baseClasses += ' border border-primary-500 bg-transparent';
    }
    
    return `${baseClasses} ${className || ''}`;
  };

  const getTextClasses = () => {
    let baseClasses = 'text-14 font-switzer-medium';
    
    if (disabled) {
      baseClasses += ' text-disabled-text';
    } else if (variant === 'primary') {
      baseClasses += ' text-white';
    } else {
      baseClasses += ' text-primary-500';
    }
    
    return baseClasses;
  };

  return (
    <TouchableOpacity
      className={getButtonClasses()}
      style={style}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text className={getTextClasses()} style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;