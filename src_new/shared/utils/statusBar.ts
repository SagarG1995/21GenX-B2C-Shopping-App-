import { getStatusBarHeight } from "react-native-safearea-height";

export const statusBarHeight = () => {
    // console.log('statusBarHeight: ', getStatusBarHeight());
    // if (StatusBar.currentHeight) {
    //   return StatusBar.currentHeight;
    // } else {
    return getStatusBarHeight();
    // }
};