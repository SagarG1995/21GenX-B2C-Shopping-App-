/**
 * @format
 */
import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
// import App from './App';
import App from './src_new/app/App';
import {name as appName1} from './app.json';
import {Buffer} from '@craftzdog/react-native-buffer';
import {enableScreens} from 'react-native-screens';
// import {Settings} from 'react-native-fbsdk-next';

enableScreens(true);
// Settings.initializeSDK();
global.Buffer = global.Buffer || Buffer;

AppRegistry.registerComponent(appName1, () => App);
