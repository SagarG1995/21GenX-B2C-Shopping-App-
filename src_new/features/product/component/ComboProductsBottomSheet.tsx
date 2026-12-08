import { View, Text, BackHandler, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetFlatList, BottomSheetModal } from '@gorhom/bottom-sheet';
import { colors } from '../../../shared/constants/colors';
import { ms, nf } from '../../../shared/constants/scale';
import ComboProductCard from './ComboProductCard';
import { fonts } from '../../../shared/constants/fonts';

interface ComboProductsBottomSheet {
    products?: any[]
    onClose?: () => void
}

const ComboProductsBottomSheet: FC<ComboProductsBottomSheet> = ({
    products = [],
    onClose
}) => {
    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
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

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );
    // console.log(products);

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ComboProductCard data={item} onClose={closeSheet} />
        )
    }, [closeSheet])

    const header = useCallback(() =>
        <Text style={styles.heading}>Available Combos</Text>
        , [])
    const separator = useCallback(() =>
        <View style={styles.separator} />
        , [])

    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['90%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleStyle={{
                // backgroundColor: colors.black
            }}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="extend"
            keyboardBlurBehavior="restore"
            style={styles.sheet}
        >
            <BottomSheetFlatList
                data={products}
                keyExtractor={i => i?._id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={header}
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 15
                }}
            />
        </BottomSheetModal>
    )
}

export default memo(ComboProductsBottomSheet)


const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(18),
        color: colors.black,
        marginBottom: 20
    },
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30),
        paddingHorizontal: 15
    },
    separator: {
        marginTop: 15
    }
})