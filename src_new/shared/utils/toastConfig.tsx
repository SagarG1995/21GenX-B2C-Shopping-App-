import React from 'react';
import Toast, { BaseToast, ErrorToast, ToastPosition } from 'react-native-toast-message';

import { Image, StyleSheet, Text, View } from 'react-native';
import { fonts } from '../../../src/utils/variables';
import { colors } from '../constants/colors';
import { icons } from '../constants/icons';


export const toastConfig: any = {

    success: (props: any) => (
        <BaseToast
            {...props}
            text1NumberOfLines={2}
            style={styles.successStyle}
            contentContainerStyle={{
                paddingLeft: 5
            }}
            text1Style={{
                fontFamily: fonts.semiBold,
                fontSize: 12,
                color: colors.white
            }}
            text2Style={{
                fontFamily: fonts.regular,
                fontSize: 9,
                color: colors.white,
            }}
            renderLeadingIcon={() => <Image source={icons.greentick} style={{ width: 24, height: 24 }} resizeMode="contain" />}
        />
    ),

    error: (props: any) => (
        <ErrorToast
            {...props}
            text1NumberOfLines={2}
            style={styles.errorStyle}
            contentContainerStyle={{
                paddingLeft: 5
            }}
            text1Style={{
                fontFamily: fonts.semiBold,
                fontSize: 12,
                color: colors.white,
            }}
            text2Style={{
                fontFamily: fonts.regular,
                fontSize: 9,
                color: colors.white
            }}
            renderLeadingIcon={() => <Image source={icons.cross2} style={{ width: 25, height: 25, alignSelf: 'center' }} resizeMode="contain" tintColor={colors.white} />}
        />
    ),

    warning: ({ text1, text2 }: any) => (
        <View style={styles.warningContainer}>
            <Image source={icons.warning} style={{ width: 25, height: 25 }} resizeMode="contain" />
            <View style={{ marginLeft: 15, flex: 1 }}>
                <Text style={styles.warningText1} numberOfLines={1}>{text1}</Text>
                {
                    text2 &&
                    <Text style={styles.warningText2} numberOfLines={1}>{text2}</Text>
                }
            </View>
        </View>
    )
};


export const showToast = (type = 'success', text1 = 'Hello', text2 = '', position: ToastPosition = 'bottom') => {

    Toast.show({
        type: type,
        text1: text1,
        text2: text2,
        position: position,
        visibilityTime: 3000,
        bottomOffset: 60
    });
}

const styles = StyleSheet.create({
    successStyle: {
        height: 44,
        width: '90%',
        backgroundColor: colors.black,
        borderRadius: 8,
        borderLeftWidth: 0,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 10,
    },
    errorStyle: {
        backgroundColor: colors.red1,
        width: '90%',
        height: 44,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 10,
        borderColor: colors.red2,
    },
    warningContainer: {
        height: 60,
        width: '90%',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingLeft: 15,
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: colors.redish
    },
    warningText1: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.white,
    },
    warningText2: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.white
    }
})
