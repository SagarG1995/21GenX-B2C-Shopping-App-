import { Text, StyleSheet, View, Image } from 'react-native'
import React, { memo, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../constants/colors'
import { ms } from '../constants/scale'
import { images } from '../constants/images'
import { fonts } from '../constants/fonts'
import CustomButton from './CustomButton'
import { transferAppToStore } from '../../features/profile/helper'

const AppUpdateBottomSheet = () => {


    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);


    useEffect(() => {
        sheetRef.current?.present();
    }, []);

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="none"
        />
    );
    return (
        <BottomSheetModal
            ref={sheetRef}
            // snapPoints={['30%']}
            enableDynamicSizing
            index={0}
            enablePanDownToClose={false}
            backdropComponent={renderBackdrop}
            handleIndicatorStyle={styles.indicator}
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetView style={styles.content}>
                <Image
                    source={images.logo}
                    style={styles.logo}
                    resizeMode='contain'
                />
                <Text style={styles.heading}>New Update Available</Text>
                <Text style={styles.subheading}>We have enhanced the app. For More features and get better experience please update for new features.</Text>
                <View style={styles.row}>
                    <CustomButton
                        label='Update Now'
                        containerStyle={styles.button}
                        onPress={transferAppToStore}
                    />
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(AppUpdateBottomSheet)

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.white,
        width: ms(40),
    },
    content: {
        backgroundColor: colors.white,
        paddingHorizontal: 15,
        paddingBottom: 20
    },
    logo: {
        width: 40,
        height: 40,
        alignSelf: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.black,
        textAlign: 'center',
        marginTop: 20
    },
    subheading: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.grey13,
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 20
    },
    button: {
        marginTop: 20,
        width: '100%'
    }
})