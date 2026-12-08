import { View, Text, BackHandler, StyleSheet, Image, Keyboard } from 'react-native'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import CustomInput from '../../../shared/component/CustomInput'
import CustomButton from '../../../shared/component/CustomButton'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { showToast } from '../../../shared/utils/toastConfig'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { applyGiftOptions } from '../cartApi'
import { setGiftPackagingData } from '../cartSlice'

const GiftPackagingBottomSheet = ({
    onClose
}: {
    onClose?: () => void
}) => {

    const dispatch = useAppDispatch()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { giftPackagingData, cartItems } = useAppSelector(state => state?.cart)

    const [recipientName, setRecipientName] = useState(giftPackagingData?.recipientName || '')
    const [message, setMessage] = useState(giftPackagingData?.message || '')
    const [senderName, setSenderName] = useState(giftPackagingData?.senderName || '')
    const [errors, setErrors] = useState({
        recipientName: '',
        message: '',
        senderName: '',
    });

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

    const validate = (
        recipient: string,
        giftMessage: string,
        sender: string,
    ) => {
        const newErrors = {
            recipientName: '',
            message: '',
            senderName: '',
        };

        if (!recipient.trim()) {
            newErrors.recipientName = 'Please enter recipient name.';
        }

        if (!giftMessage.trim()) {
            newErrors.message = 'Please enter your message.';
        }

        if (!sender.trim()) {
            newErrors.senderName = 'Please enter sender name.';
        }

        return {
            isValid: Object.values(newErrors).every(item => item === ''),
            errors: newErrors,
        };
    };

    const validateField = (
        field: 'recipientName' | 'message' | 'senderName',
    ) => {
        const validation = validate(
            recipientName,
            message,
            senderName,
        );

        setErrors(prev => ({
            ...prev,
            [field]: validation.errors[field],
        }));

        return !validation.errors[field];
    };

    const onApply = async () => {
        const validation = validate(
            recipientName,
            message,
            senderName,
        );
        setErrors(validation.errors);
        if (!validation.isValid) {
            return;
        }

        const cartIds = cartItems?.flatMap(item => item?.products?.map((itm: { cart_id: any }) => itm?.cart_id))
        const param = {
            cart_ids: cartIds,
            gift_packaging: {
                is_selected: true,
                recipient_name: recipientName,
                sender_name: senderName,
                message: message
            }
        }
        const res = await applyGiftOptions(param)
        if (res?.success) {
            Keyboard.dismiss()
            showToast('success', "Gift Options Added! 😊")
            closeSheet?.()
            dispatch(setGiftPackagingData({
                recipientName,
                senderName,
                message
            }))
        } else {
            showToast('error', res?.message)
        }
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
        >
            <BottomSheetScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps='handled'>
                <Text style={styles.heading2}>Gift Packaging</Text>
                <Text style={styles.heading}>Make It Special</Text>

                <CustomInput
                    value={recipientName}
                    label='Recipient Name*'
                    inputContainer={[errors?.recipientName && styles.errorInput]}
                    containerStyle={styles.mt_15}
                    placeholder='Enter recipient name'
                    onChangeText={setRecipientName}
                    onBlur={() => validateField('recipientName')}
                />
                {
                    errors?.recipientName &&
                    <Text style={styles.errorLabel}>{errors?.recipientName}</Text>
                }
                <CustomInput
                    value={message}
                    onChangeText={setMessage}
                    onBlur={() => validateField('message')}
                    label='Message*'
                    placeholder='Enter a personal note...'
                    inputContainer={[errors?.message && styles.errorInput]}
                    containerStyle={styles.mt_15}
                    multiline
                    numberOfLines={3}
                    inputStyle={{
                        height: 80
                    }}
                />
                {
                    errors?.message &&
                    <Text style={styles.errorLabel}>{errors?.message}</Text>
                }
                <CustomInput
                    value={senderName}
                    onChangeText={setSenderName}
                    onBlur={() => validateField('senderName')}
                    label='Sender Name*'
                    placeholder='Enter your name'
                    inputContainer={[errors?.senderName && styles.errorInput]}
                    containerStyle={styles.mt_15}
                />
                {
                    errors?.senderName &&
                    <Text style={styles.errorLabel}>{errors?.senderName}</Text>
                }
                <Text style={styles.note}>
                    <Text style={{ fontFamily: fonts.bold }}>Please Note:</Text> Gift packaging is not available for Pay on Delivery orders.
                </Text>

                <CustomButton
                    label='APPLY GIFT PACKAGING'
                    labelStyle={{ fontFamily: fonts.bold, fontSize: nf(12) }}
                    containerStyle={styles.button}
                    onPress={onApply}
                />

                <View style={[styles.row, { marginTop: 30 }]}>
                    <Text style={[styles.heading, { fontSize: nf(12), marginTop: 0 }]}>
                        HOW DOES IT WORKS?
                    </Text>
                    <View style={[styles.line]} />
                </View>
                <View style={[styles.row, styles.mt_15, { alignItems: 'flex-start' }]}>
                    <Image source={icons.penciledit} resizeMode='contain' style={styles.icon} />
                    <View style={[styles.flex1, { paddingLeft: 5 }]} >
                        <Text style={styles.label}>Personalized card</Text>
                        <Text style={styles.subLabel}>Your message will be printed on a card placed inside the package.</Text>
                    </View>
                </View>
                <View style={[styles.row, styles.mt_15, { alignItems: 'flex-start' }]}>
                    <Image source={icons.file} resizeMode='contain' style={styles.icon} />
                    <View style={[styles.flex1, { paddingLeft: 5 }]} >
                        <Text style={styles.label}>Invoice will be included</Text>
                        <Text style={styles.subLabel}>The receiver will get an invoice showing the gift amount or discount.</Text>
                    </View>
                </View>
                <View style={[styles.row, styles.mt_15, { alignItems: 'flex-start' }]}>
                    <Image source={icons.tag} resizeMode='contain' style={styles.icon} />
                    <View style={[styles.flex1, { paddingLeft: 5 }]} >
                        <Text style={styles.label}>Original product tags retained</Text>
                        <Text style={styles.subLabel}>MRP tags will be left intact for easy exchanges.</Text>
                    </View>
                </View>
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(GiftPackagingBottomSheet)

const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    flex1: {
        flex: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    mt_15: {
        marginTop: 15
    },
    scroll: {
        flexGrow: 1,
        paddingTop: 10,
        paddingHorizontal: 15,
        paddingBottom: 30
    },
    heading2: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey4
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(19),
        color: colors.black,
        marginTop: 5
    },
    note: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        marginTop: 15
    },
    button: {
        width: '100%',
        marginTop: 35
    },
    line: {
        height: 2,
        flex: 1,
        backgroundColor: colors.grey14,
        marginLeft: 10
    },
    icon: {
        width: 15,
        height: 15
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black,
    },
    subLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        marginTop: 4
    },
    errorInput: {
        borderColor: colors.red1
    },
    errorLabel: {
        color: colors.red1,
        marginTop: 2
    }
})