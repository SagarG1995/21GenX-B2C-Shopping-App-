import { Text, BackHandler, StyleSheet, View } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import CustomButton from '../../../shared/component/CustomButton'
import { useAppDispatch } from '../../../redux/store'
import { setPaymentMode, setSaveCards } from '../paymentSlice'
import { showToast } from '../../../../src/utils/toast'
import { validateCard } from '../validation'
import { StackActions, useNavigation } from '@react-navigation/native'

interface AddCardBottomSheetInterface {
    isEmi?: boolean
    onClose?: (success?: boolean) => void
}

const AddCardBottomSheet: FC<AddCardBottomSheetInterface> = ({
    isEmi = false,
    onClose
}) => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [name, setName] = useState('')
    const [number, setNumber] = useState('')
    const [expire, setExpire] = useState('')
    const [cvv, setCvv] = useState('')

    const closeSheet = useCallback((success: boolean = false) => {
        sheetRef.current?.dismiss();
        onClose?.(success)
        return true; // prevent default back action
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        // 👇 Add back handler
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
            pressBehavior="close"   // tap outside to close
            onPress={closeSheet}
        />
    );

    const onProceed = () => {
        const error = validateCard({
            name,
            number,
            expire,
            cvv,
        });

        if (error) {
            showToast('error', error);
            return;
        }
        const secretName = "**** **** **** " + number?.substring(number?.length - 4, number?.length)
        const obj = {
            cardNumber: number,
            data: {
                name: secretName,
                customerName: name,
                cardNumber: number,
                month: expire.split('/')?.[0],
                year: expire.split('/')?.[1],
                cvv,
                method: 'card',
            }
        }
        dispatch(setSaveCards(obj))
        showToast('success', "Card Added.")
        if (isEmi) {
            dispatch(setPaymentMode({
                mode: 'emi', data: obj?.data
            }))
            navigation.dispatch(StackActions.popTo('checkout'))
        }
        closeSheet()
    }

    const formatCardNumber = (value: string) => {
        // Remove existing spaces
        const cleaned = value.replace(/\s/g, '');

        // Keep only digits
        const digits = cleaned.replace(/\D/g, '').slice(0, 16);

        // Add space after every 4 digits
        return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    };

    const formatExpiry = (value: string) => {
        const digits = value.replace(/\D/g, '').slice(0, 4);
        if (digits.length <= 2) {
            // Don't allow month > 12
            if (digits.length === 2) {
                const month = Number(digits);
                if (month > 12) {
                    return '12';
                }
            }

            return digits;
        }
        return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    };


    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['60%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose     // 👈 swipe down to close
            backdropComponent={renderBackdrop}   // 👈 backdrop
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
        >
            <View style={styles.container}>
                <BottomSheetScrollView
                    contentContainerStyle={[styles.scroll]}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.subHeading}>Seamless Experience</Text>
                    <Text style={styles.heading}>Card Info</Text>

                    <BottomSheetTextBox
                        label='Name on card'
                        placeholder='Your Name'
                        value={name}
                        containerStyle={styles.mt_30}
                        onChangeText={setName}
                    />

                    <BottomSheetTextBox
                        label='Card number'
                        placeholder='0000 0000 0000 0000 0000'
                        value={number}
                        containerStyle={styles.mt_15}
                        maxLength={20}
                        // onChangeText={setNumber}
                        onChangeText={(value) => setNumber(formatCardNumber(value))}
                        keyboardType='number-pad'
                    />

                    <View style={[styles.row, styles.mt_15]}>
                        <BottomSheetTextBox
                            label='Card Expiry'
                            placeholder='MM/YY'
                            value={expire}
                            containerStyle={styles.flex1}
                            onChangeText={(e) => setExpire(formatExpiry(e))}
                            keyboardType='number-pad'
                            maxLength={5}
                        />
                        <BottomSheetTextBox
                            label='CVV'
                            placeholder='000'
                            value={cvv}
                            containerStyle={[styles.flex1, { marginLeft: 10 }]}
                            onChangeText={setCvv}
                            keyboardType='number-pad'
                            maxLength={3}
                        />
                    </View>

                    <CustomButton
                        label='Procced'
                        containerStyle={[styles.mt_30, { height: 38 }]}
                        onPress={onProceed}
                    />

                </BottomSheetScrollView>
            </View>
            {/* <Toast config={toastConfig} /> */}
        </BottomSheetModal>
    )
}

export default memo(AddCardBottomSheet)

const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey2,
        width: ms(60),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1
    },
    container: {
        flex: 1,
        paddingHorizontal: ms(15)
    },
    scroll: {
        flexGrow: 1,
        paddingBottom: 20,
        paddingTop: ms(20)
    },
    mt_15: {
        marginTop: ms(15)
    },
    mt_30: {
        marginTop: ms(30)
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(20),
        color: colors.black,
        marginTop: 5
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    }
})