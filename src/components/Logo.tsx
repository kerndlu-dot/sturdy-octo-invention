import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { 
  Defs, 
  LinearGradient, 
  Stop, 
  Path, 
  Ellipse, 
  Rect,
  G,
  RadialGradient
} from 'react-native-svg';

interface LogoProps {
  size?: number;
  style?: any;
}

const Logo: React.FC<LogoProps> = ({ size = 100, style }) => {
  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          {/* Gray background gradient */}
          <RadialGradient id="backgroundGradient" cx="50%" cy="30%" r="80%">
            <Stop offset="0%" stopColor="#f3f4f6" />
            <Stop offset="100%" stopColor="#9ca3af" />
          </RadialGradient>
          
          {/* Toilet bowl gradients */}
          <LinearGradient id="bowlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" />
            <Stop offset="50%" stopColor="#e5e7eb" />
            <Stop offset="100%" stopColor="#d1d5db" />
          </LinearGradient>
          
          <LinearGradient id="innerBowlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#1e3a8a" />
            <Stop offset="50%" stopColor="#3b82f6" />
            <Stop offset="100%" stopColor="#1e40af" />
          </LinearGradient>
          
          <LinearGradient id="seatGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#f8fafc" />
            <Stop offset="50%" stopColor="#e2e8f0" />
            <Stop offset="100%" stopColor="#cbd5e1" />
          </LinearGradient>
          
          <LinearGradient id="tankGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" />
            <Stop offset="50%" stopColor="#f1f5f9" />
            <Stop offset="100%" stopColor="#e2e8f0" />
          </LinearGradient>
        </Defs>
        
        {/* Background circle */}
        <Ellipse
          cx="50"
          cy="50"
          rx="48"
          ry="48"
          fill="url(#backgroundGradient)"
          stroke="#6b7280"
          strokeWidth="0.5"
        />
        
        {/* Toilet tank */}
        <Rect
          x="25"
          y="15"
          width="50"
          height="25"
          rx="8"
          ry="8"
          fill="url(#tankGradient)"
          stroke="#d1d5db"
          strokeWidth="0.5"
        />
        
        {/* Tank details */}
        <Rect
          x="45"
          y="20"
          width="10"
          height="8"
          rx="2"
          fill="#e5e7eb"
          stroke="#9ca3af"
          strokeWidth="0.3"
        />
        
        {/* Toilet bowl base */}
        <Path
          d="M 20 45 Q 20 40 25 40 L 75 40 Q 80 40 80 45 L 80 75 Q 80 85 70 85 L 30 85 Q 20 85 20 75 Z"
          fill="url(#bowlGradient)"
          stroke="#d1d5db"
          strokeWidth="0.5"
        />
        
        {/* Toilet seat */}
        <Ellipse
          cx="50"
          cy="50"
          rx="25"
          ry="18"
          fill="url(#seatGradient)"
          stroke="#cbd5e1"
          strokeWidth="0.5"
        />
        
        {/* Inner bowl (water) */}
        <Ellipse
          cx="50"
          cy="52"
          rx="20"
          ry="14"
          fill="url(#innerBowlGradient)"
          opacity="0.8"
        />
        
        {/* Water shimmer effect */}
        <Ellipse
          cx="45"
          cy="48"
          rx="8"
          ry="6"
          fill="#67e8f9"
          opacity="0.4"
        />
        
        {/* 3D shadow effect */}
        <Ellipse
          cx="52"
          cy="87"
          rx="25"
          ry="8"
          fill="#000000"
          opacity="0.1"
        />
        
        {/* Highlight on tank */}
        <Rect
          x="30"
          y="18"
          width="15"
          height="4"
          rx="2"
          fill="#ffffff"
          opacity="0.6"
        />
        
        {/* Highlight on bowl */}
        <Ellipse
          cx="40"
          cy="45"
          rx="8"
          ry="6"
          fill="#ffffff"
          opacity="0.3"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Logo;