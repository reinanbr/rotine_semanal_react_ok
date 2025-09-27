declare module 'expo-linear-gradient' {
  import { ViewStyle } from 'react-native';
  import React from 'react';

  export interface LinearGradientProps {
    colors: string[];
    style?: ViewStyle;
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    children?: React.ReactNode;
  }

  export const LinearGradient: React.ComponentType<LinearGradientProps>;
}

declare module '@expo/vector-icons' {
  import React from 'react';

  export interface IconProps {
    name: string;
    size?: number;
    color?: string;
    style?: any;
  }

  export const Ionicons: React.ComponentType<IconProps>;
}
