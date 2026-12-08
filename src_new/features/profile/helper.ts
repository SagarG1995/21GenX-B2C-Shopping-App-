import DeviceInfo from "react-native-device-info";
import { isAndroid, isIOS } from "../../shared/constants/dimensions";
import { Linking } from "react-native";
const semver = require('semver');

export const appUpdateComparison = (dbVersion: { versionName: any; versionCode: string | number; }) => {
    // console.log(dbVersion);

    const build = DeviceInfo.getBuildNumber();
    const version = DeviceInfo.getVersion();
    // console.log(version);

    if (isIOS) {
        if (semver.lt(version, dbVersion?.versionName)) {
            // p1 < p2 (less than)
            return true;
        } else {
            return false;
        }
    } else {
        if (+build < +dbVersion?.versionCode) {
            return true;
        } else {
            return false;
        }
    }
};

export const transferAppToStore = () => {
    if (isAndroid) {
        Linking.openURL(
            'https://play.google.com/store/apps/details?id=com.genxproject',
        );
    } else {
        Linking.openURL('itms-apps://apps.apple.com/us/app/21genx/id6745773336');
    }
};