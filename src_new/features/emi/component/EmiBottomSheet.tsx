import { View, StyleSheet, BackHandler, Text } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetFlatList, BottomSheetModal } from '@gorhom/bottom-sheet'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import EmiPlanCard from './EmiPlanCard'
import { fonts } from '../../../shared/constants/fonts'

interface EmiBottomSheet {
    banks?: Array<any>
    onClose?: () => void
}

const EmiBottomSheet: FC<EmiBottomSheet> = ({
    banks = [],
    onClose
}) => {
    console.log(banks);

    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.();
        return true;
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    const renderItem = useCallback(({ item }: any) => {
        return (
            <EmiPlanCard
                plans={item}
            />
        )
    }, [])

    const separator = useCallback(() =>
        <View style={styles.separator} />
        , [])

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );
    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['80%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="interactive"
            keyboardBlurBehavior="restore"
            style={styles.sheet}
        >
            <View style={styles.header}>
                <Text style={styles.heading}>EMI Options</Text>
                <Text style={styles.subHeading}>Available on payments made via Razorpay</Text>
            </View>
            <BottomSheetFlatList
                data={banks}
                keyExtractor={(i) => i?.bankCode}
                renderItem={renderItem}
                ItemSeparatorComponent={separator}
                contentContainerStyle={styles.listContainer}
                style={{
                    marginTop: 10
                }}
            />
        </BottomSheetModal>
    )
}

export default memo(EmiBottomSheet)

const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    flex1: {
        flex: 1
    },
    sheet: {
        flex: 1,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30),
    },
    separator: {
        height: 1,
        borderBottomColor: colors.grey6,
        borderBottomWidth: 1,
    },
    header: {
        paddingHorizontal: 15,
        borderBottomColor: colors.grey24,
        borderBottomWidth: 1,
        paddingVertical: 10,
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(15),
        color: colors.black,
    },
    subHeading: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
    }
})