import { View, Text, BackHandler, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAppSelector } from '../../../redux/store'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { useRoute } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { isArray } from 'lodash'

interface SpecificationBottomSheet {
    modalType: string
    modalData: any
    onClose?: () => void
}

const SpecificationBottomSheet: FC<SpecificationBottomSheet> = ({
    modalData,
    modalType,
    onClose
}) => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])
    const insets = useSafeAreaInsets()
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
    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={modalType === 'specification' ? ['90%'] : ['50%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="extend"
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.heading}>
                    {
                        modalType === 'specification' ?
                            "Specification" : 'Return & Replacement'
                    }
                </Text>
                {
                    modalType === 'specification' &&
                    <View style={{ marginTop: 15 }}>
                        {
                            (isArray(modalData)) &&
                            modalData?.map((item: any, index: number) =>
                                <View style={styles.dataRow} key={index + "SPEC"}>
                                    <Text style={styles.rowName}>{item?.attribute_name}</Text>
                                    <Text style={styles.rowValue}>{item?.attribute_value}</Text>
                                </View>
                            )
                        }
                        <Text style={[styles.heading2, { marginTop: 15 }]}>Description</Text>
                        <Text style={[styles.text, { marginTop: 15 }]}>
                            {
                                productDetailsMeta?.product_description
                            }
                        </Text>
                    </View>
                }
                {
                    modalType === 'return' &&
                    <View style={{ marginTop: 15 }}>
                        <Text style={styles.heading2}>Free Shipping</Text>
                        <Text style={[styles.text, { marginTop: 5 }]}>We cover the delivery cost—no extra charges.</Text>
                        <Text style={[styles.heading2, { marginTop: 15 }]}>7-Day Hassle-Free Returns</Text>
                        <Text style={[styles.text, { marginTop: 5 }]}>Easy returns within 7 days, no complications.</Text>
                    </View>
                }
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(SpecificationBottomSheet)


const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        paddingBottom: 20,
        paddingTop: 20,
        paddingHorizontal: ms(15)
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
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(18),
        color: colors.black
    },
    heading2: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey2
    },
    dataRow: {
        flexDirection: 'row',
        height: 46,
        alignItems: 'center',
        borderBottomColor: colors.grey22,
        borderBottomWidth: 0.4,
        gap: 15
    },
    rowName: {
        flex: 0.5,
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black,
        textTransform: 'uppercase'
    },
    rowValue: {
        flex: 0.5,
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.grey23,
        textTransform: 'uppercase'
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
    }
})