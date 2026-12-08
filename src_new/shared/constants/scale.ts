
import { PixelRatio } from 'react-native';
import { WINDOW_WIDTH } from './dimensions';

const guidelineBaseWidth = 375;

const moderateScale = (size: number, factor = 0.5) => {
    const scale = WINDOW_WIDTH / guidelineBaseWidth;
    const newSize = size * scale;
    return size + (newSize - size) * factor;
};

export const ms = (size: number) => moderateScale(size);




// ******* NORMALIZE FOR FONTS ********//

// const fontScale = PixelRatio.getFontScale();

const normalizeFont = (size: number) => {
    const fontScale = PixelRatio.getFontScale();
    return size / fontScale;
};

export const nf = (size: number) => normalizeFont(size)