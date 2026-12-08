import { View, Text, BackHandler, StyleSheet, Image } from 'react-native'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useAppDispatch, useAppSelector } from '../../redux/store'
import { colors } from '../constants/colors'
import { ms, nf } from '../constants/scale'
import { setNotifyProductIds, setNotifyRequestProductId, setShowProductNotifyModal } from '../../features/product/productSlice'
import { notifyMe } from '../../features/product/productApi'
import { showToast } from '../utils/toastConfig'
import { fonts } from '../constants/fonts'
import { icons } from '../constants/icons'
import BottomSheetTextBox from './BottomSheetTextBox'
import CustomButton from './CustomButton'

interface ProductNotifyBottomSheet {

}

const ProductNotifyBottomSheet: FC<ProductNotifyBottomSheet> = ({

}) => {
    const dispatch = useAppDispatch()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { notifyRequestProductId } = useAppSelector(s => s?.product)

    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        dispatch(setShowProductNotifyModal(false))
        return true;
    }, [dispatch]);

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

    const onNotify = useCallback(async () => {
        if (!email) {
            setError("Email is Required.")
            return
        }
        const param = {
            product_id: notifyRequestProductId,
            email: email,
            phone: phone
        }
        setLoading(true)
        const res = await notifyMe(param)
        setLoading(false)
        if (res?.success) {
            dispatch(setNotifyProductIds(notifyRequestProductId))
            dispatch(setNotifyRequestProductId(''))
            showToast('success', 'You’re on the list!', 'We’ll notify you when it’s back.')
            closeSheet()
        } else {
            showToast('error', res?.message)
        }
    }, [closeSheet, email, notifyRequestProductId, dispatch, phone])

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
            // snapPoints={['50%']}
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="interactive"
            keyboardBlurBehavior="restore"
        >
            <BottomSheetView style={styles.scroll}>
                <View style={styles.bellIconConatiner}>
                    <Image source={icons.bellfill} resizeMode='contain' style={styles.icon} />
                </View>
                <Text style={styles.heading}>This item is currently unavailable.</Text>
                <Text style={styles.subHeading}>Join the waitlist and we'll notify you as soon as it's back!</Text>

                <BottomSheetTextBox
                    value={email}
                    label='Email*'
                    keyboardType='email-address'
                    placeholder='Enter Your Email Address'
                    onChangeText={setEmail}
                    inputContainer={[error && { borderColor: colors.red1 }]}
                    containerStyle={[{ marginTop: 15 }]}
                    onBlur={() => setError('')}
                />
                {
                    error &&
                    <Text style={styles.errorLabel}>{error}</Text>
                }
                <BottomSheetTextBox
                    value={phone}
                    label='Phone'
                    keyboardType='number-pad'
                    placeholder='Enter Your Phone Number'
                    onChangeText={setPhone}
                    containerStyle={{
                        marginTop: 15
                    }}
                />
                <View style={[styles.row, { marginTop: 20, gap: 15 }]}>
                    <CustomButton
                        label='Cancel'
                        labelStyle={{ color: colors.black }}
                        containerStyle={[styles.button, styles.wButton]}
                        onPress={closeSheet}
                    />
                    <CustomButton
                        image={icons.bellwhite}
                        label='Notify Me'
                        loading={loading}
                        containerStyle={[styles.button]}
                        onPress={onNotify}
                    />
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default ProductNotifyBottomSheet


const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    scroll: {
        // flexGrow: 1,
        paddingBottom: ms(20),
        paddingHorizontal: ms(15),
        paddingTop: 20
    },
    bellIconConatiner: {
        width: 50,
        height: 50,
        borderRadius: 30,
        backgroundColor: colors.grey8,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    icon: {
        width: 30,
        height: 30
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(15),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.black,
        textAlign: 'center',
        marginTop: 8
    },
    button: {
        flex: 1,
        height: ms(35)
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    errorLabel: {
        color: colors.red1,
        marginTop: 4
    }

})