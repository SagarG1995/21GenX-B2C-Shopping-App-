import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
const { width: screenWidth, height: screenHeight } = Dimensions.get('screen')

export const WINDOW_WIDTH = width;
export const WINDOW_HEIGHT = height;

export const SCREEN_WIDTH = screenWidth;
export const SCREEN_HEIGHT = screenHeight;

export const isSmallDevice = WINDOW_WIDTH < 360;

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
