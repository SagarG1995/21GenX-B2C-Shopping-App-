import { View, Text, BackHandler, StyleSheet, Image } from 'react-native'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView, BottomSheetView } from '@gorhom/bottom-sheet';
import { colors } from '../../../shared/constants/colors';
import { ms, nf } from '../../../shared/constants/scale';
import { fonts } from '../../../shared/constants/fonts';
import { icons } from '../../../shared/constants/icons';
import { useAppDispatch, useAppSelector } from '../../../redux/store';
import { getDeliverDate } from '../../address/addressApi';
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn';
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox';
import CustomButton from '../../../shared/component/CustomButton';
import AddressCard from '../../address/component/AddressCard';
import { navigate } from '../../../app/navigation/NavigationRef';
import { setPincodeAvailablility } from '../../address/addressSlice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions';

interface DeliveryDetailsBottomSheet {
    productId: string;
    onClose?: () => void
}

const DeliveryDetailsBottomSheet: FC<DeliveryDetailsBottomSheet> = ({
    productId,
    onClose
}) => {

    const scrollRef = useRef<any>(null)
    const insets = useSafeAreaInsets()
    const dispatch = useAppDispatch()
    const sheetRef = useRef<BottomSheetModal>(null);
    const isLoggedIn = useIsLoggedIn()
    const { address, pincodeAvailablility } = useAppSelector(state => state?.address)
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[productId])

    const [pincode, setPincode] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (pincodeAvailablility?.pincode)
            setPincode(pincodeAvailablility?.pincode);
    }, [pincodeAvailablility?.pincode]);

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

    const getDeliveryDateByPincode = useCallback(async () => {
        const sellerId = productDetailsMeta?.seller_id;
        if (!sellerId) return;

        setLoading(true);
        await getDeliverDate(sellerId, productId);
        setLoading(false);
        requestAnimationFrame(() => {
            scrollRef.current?.scrollTo({
                y: 0,
                animated: false,
            });
        })
    }, [productDetailsMeta?.seller_id, productId]);

    const onPincodeCheck = () => {
        dispatch(setPincodeAvailablility({ ...pincodeAvailablility, pincode: pincode }))
        getDeliveryDateByPincode()
    }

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
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            style={styles.sheet}
            topInset={insets.top}
            maxDynamicContentSize={SCREEN_HEIGHT * 0.7}
            enableHandlePanningGesture
            enableOverDrag={false}
        >
            <BottomSheetView style={styles.container}>
                <BottomSheetScrollView ref={scrollRef} bounces={false} contentContainerStyle={styles.scroll}>
                    <Text style={styles.heading}>Select Address</Text>
                    <View style={[styles.row, styles.mt_15]}>
                        <Image source={icons.truck3} style={styles.icon} />
                        <Text style={[styles.text, { fontFamily: fonts.bold }]}>  Expected delivery by {pincodeAvailablility?.deliveryDate}</Text>
                    </View>
                    <View style={[styles.mt_25]}>
                        <Text style={[styles.heading2]}>Delivery Detail</Text>
                        <Text style={[styles.text2, { marginTop: 6 }]}>Enter Pincode to check deivery date / pickup option</Text>
                        <BottomSheetTextBox
                            placeholder='Enter Pincode'
                            value={pincode}
                            onChangeText={setPincode}
                            keyboardType="number-pad"
                            maxLength={6}
                            containerStyle={{ marginTop: 10 }}
                        />
                        <CustomButton
                            label='Check'
                            loading={loading}
                            containerStyle={styles.button}
                            onPress={onPincodeCheck}
                        />
                    </View>
                    {
                        isLoggedIn &&
                        <>
                            <CustomButton
                                label='+ Add New Address'
                                labelStyle={{ color: colors.black, fontSize: 12 }}
                                containerStyle={[styles.button, styles.wButton, styles.mt_15]}
                                onPress={() => {
                                    closeSheet()
                                    navigate('editaddress')
                                }}
                            />
                            <View style={styles.mt_25}>
                                <Text style={[styles.heading2, { marginBottom: 0 }]}>Saved Address:</Text>
                                {
                                    address?.length === 0 &&
                                    <Text style={[styles.errorLabel]}>No Address Added.</Text>
                                }
                                {
                                    address?.map((item) => (
                                        <AddressCard
                                            data={item}
                                            key={item?._id}
                                            showActionButton
                                            showEditButton={false}
                                            canGoBack={false}
                                            onUpdateDefaultAddress={getDeliveryDateByPincode}
                                        />
                                    ))
                                }
                            </View>
                        </>
                    }
                </BottomSheetScrollView>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default DeliveryDetailsBottomSheet

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        maxHeight: SCREEN_HEIGHT * 0.7,
    },
    scroll: { paddingBottom: 20, paddingHorizontal: ms(15) },
    mt_15: { marginTop: 15 },
    mt_25: { marginTop: 25 },
    row: { flexDirection: 'row', alignItems: 'center' },
    sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden' },
    indicator: { backgroundColor: colors.grey1, width: ms(60) },
    heading: { fontFamily: fonts.medium, fontSize: nf(18), color: colors.black },
    heading2: { fontFamily: fonts.semiBold, fontSize: nf(13), color: colors.grey2 },
    errorLabel: { fontFamily: fonts.semiBold, fontSize: nf(13), color: colors.red1 },
    icon: { width: 16, height: 16 },
    text: { fontFamily: fonts.regular, fontSize: 12, color: colors.black },
    text2: { fontFamily: fonts.regular, fontSize: 12, color: colors.black },
    button: { height: 35, marginTop: 10 },
    wButton: { backgroundColor: colors.bgcolor, borderColor: colors.grey1, borderWidth: 1 }
})