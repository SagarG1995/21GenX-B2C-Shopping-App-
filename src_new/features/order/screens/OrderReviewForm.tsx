import { View, Text, StyleSheet, Image } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ReviewCard from '../component/ReviewCard'
import CustomButton from '../../../shared/component/CustomButton'
import { REVIEW_OPTIONS } from '../variables'
import { CommonActions, useNavigation, useRoute } from '@react-navigation/native'
import { checkReviewExists, submitReview } from '../orderApi'
import { icons } from '../../../shared/constants/icons'
import { showToast } from '../../../shared/utils/toastConfig'
import { images } from '../../../shared/constants/images'
import OrderReviewFormSkeleton from '../../../shared/skeleton/OrderReviewFormSkeleton'

const OrderReviewForm = () => {

    const navigation = useNavigation()
    const insets = useSafeAreaInsets()
    const route = useRoute<any>()
    const order_id = route?.params?.order_id
    const user_id = route?.params?.user_id

    const [form, setForm] = useState({
        experience: 0,
        usability: null as string | null,
        discovery: null as string | null,
        checkout: null as string | null,
        fulfillment: null as string | null,
        insights: '' as string,
    })
    const [loading, setLoading] = useState(true)
    const [submitLoader, setSubmitLoader] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [triedSubmit, setTriedSubmit] = useState(false)
    const [alreadyApplied, setAlreadyApplied] = useState(false)
    const [justApplied, setJustApplied] = useState(false)



    const checkExist = useCallback(async () => {
        setLoading(true)
        const res = await checkReviewExists(order_id, user_id)
        setLoading(false)
        // console.log('checkExist==> ', res);
        if (res?.status === 404 && res?.data?.submitted === false) {
            setAlreadyApplied(false)
        } else if (res?.success && res?.data?.submitted) {
            setAlreadyApplied(true)
        }

    }, [order_id, user_id])

    useEffect(() => {
        checkExist()
    }, [checkExist])


    const update = (key: keyof typeof form, val: any) => {
        setForm(prev => ({ ...prev, [key]: val }))
        // clear error on change
        if (errors[key]) {
            setErrors(prev => {
                const copy = { ...prev }
                delete copy[key]
                return copy
            })
        }
    }

    const validate = () => {
        const newErrors: Record<string, string> = {}
        if (!form.experience) newErrors.experience = 'Please rate your experience'
        if (!form.usability) newErrors.usability = 'This field is required'
        if (!form.discovery) newErrors.discovery = 'This field is required'
        if (!form.checkout) newErrors.checkout = 'This field is required'
        if (!form.fulfillment) newErrors.fulfillment = 'This field is required'
        // insights is optional - NO VALIDATION
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        setTriedSubmit(true)
        if (!validate()) return
        const payload = {
            user_id: user_id,
            user_order_id: order_id,
            experience: form.experience,
            usability: form.usability!,
            discovery: form.discovery!,
            checkout: form.checkout!,
            fulfillment: form.fulfillment!,
            insights: form?.insights.trim() ? form?.insights.trim() : '', // optional
            source: 'app'
        }
        // console.log('API PAYLOAD ->', payload)
        setSubmitLoader(true)
        const res = await submitReview(payload)
        setSubmitLoader(false)
        // console.log(res);
        if (res?.success) {
            setJustApplied(true)
            // showToast('success', res?.message)
        } else {
            setJustApplied(false)
            showToast('error', res?.message)
        }

    }

    const isValid = form.experience > 0 && form.usability && form.discovery && form.checkout && form.fulfillment

    const continueShopping = () => {
        if (navigation.canGoBack()) {
            navigation.goBack()
            return
        }
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [
                    { name: 'home' },
                ],
            })
        );
    }

    return (
        <View
            style={[
                styles.container,
                {
                    paddingTop: insets.top + 30,
                },
            ]}
        >
            {
                alreadyApplied ?
                    <View style={styles.content}>
                        <View style={styles.messagebox}>
                            <Image source={icons.bluetick} resizeMode='contain' style={styles.bluetick} />
                            <Image source={images.thankyou} resizeMode='contain' style={styles.thankyou} />
                            <Text style={styles.h1} adjustsFontSizeToFit numberOfLines={1}>You've already shared your feedback</Text>
                            <Text style={styles.h2} adjustsFontSizeToFit numberOfLines={2}>We already have your response for this order. Thank you for helping us make 21GenX better.</Text>
                            <View style={[styles.orderView, { alignSelf: 'center' }]}>
                                <Image source={icons.box} resizeMode='contain' style={styles.box} />
                                <Text style={styles.order}>Order #{order_id}</Text>
                            </View>
                        </View>
                        <CustomButton
                            label='Continue to shopping'
                            containerStyle={{
                                height: 40,
                                marginTop: 20
                            }}
                            onPress={continueShopping}
                        />
                    </View>
                    :
                    justApplied ?
                        <View style={styles.content}>
                            <View style={styles.messagebox}>
                                <Image source={icons.bluetick} resizeMode='contain' style={styles.bluetick} />
                                <Image source={images.thankyou} resizeMode='contain' style={styles.thankyou} />
                                <Text style={styles.h1} adjustsFontSizeToFit numberOfLines={1}>Your feedback has been submitted</Text>
                                <Text style={styles.h2} adjustsFontSizeToFit numberOfLines={2}>We read every response — it helps us make 21GenX better for you.</Text>
                            </View>
                            <View style={[styles.orderView, { alignSelf: 'center' }]}>
                                <Image source={icons.box} resizeMode='contain' style={styles.box} />
                                <Text style={styles.order}>Order #{order_id}</Text>
                            </View>
                            <CustomButton
                                label='Continue to shopping'
                                containerStyle={{
                                    height: 40,
                                    marginTop: 20
                                }}
                                onPress={continueShopping}
                            />
                        </View>
                        :
                        loading ?
                            <OrderReviewFormSkeleton />
                            :
                            <KeyboardAwareScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                                <Text style={styles.heading}>Help Us Make 21GenX Better</Text>
                                <Text style={styles.subHeading}>Your feedback helps us create a better, simpler shopping experience.</Text>
                                <View style={styles.orderView}>
                                    <Image source={icons.box} resizeMode='contain' style={styles.box} />
                                    <Text style={styles.order}>Order #{order_id}</Text>
                                </View>
                                <ReviewCard
                                    label='01 / EXPERIENCE'
                                    question='How would you rate your overall shopping experience with 21GenX?'
                                    containerStyle={styles.mt_20}
                                    showStar
                                    value={form.experience}
                                    onChange={(v) => update('experience', v)}
                                    error={triedSubmit ? errors.experience : undefined}
                                />

                                <ReviewCard
                                    label='02 / USABILITY'
                                    question='How easy was it to explore 21GenX?'
                                    options={REVIEW_OPTIONS.usability_discovery}
                                    value={form.usability}
                                    onChange={(v) => update('usability', v)}
                                    containerStyle={styles.mt_10}
                                    error={triedSubmit ? errors.usability : undefined}
                                />
                                <ReviewCard
                                    label='03 / DISCOVERY'
                                    question='How easy was it to find products relevant to you?'
                                    options={REVIEW_OPTIONS.usability_discovery}
                                    value={form.discovery}
                                    onChange={(v) => update('discovery', v)}
                                    containerStyle={styles.mt_10}
                                    error={triedSubmit ? errors.discovery : undefined}
                                />
                                <ReviewCard
                                    label='04 / CHECKOUT'
                                    question='How smooth was your ordering & checkout experience?'
                                    options={REVIEW_OPTIONS.checkout_fulfillment}
                                    value={form.checkout}
                                    onChange={(v) => update('checkout', v)}
                                    containerStyle={styles.mt_10}
                                    error={triedSubmit ? errors.checkout : undefined}
                                />
                                <ReviewCard
                                    label='05 / FULFILLMENT'
                                    question='How would you rate your overall delivery & service experience?'
                                    options={REVIEW_OPTIONS.checkout_fulfillment}
                                    value={form.fulfillment}
                                    onChange={(v) => update('fulfillment', v)}
                                    containerStyle={styles.mt_10}
                                    error={triedSubmit ? errors.fulfillment : undefined}
                                />

                                <ReviewCard
                                    label='06 / INSIGHTS'
                                    question='What could we do better?'
                                    showTextBox
                                    containerStyle={styles.mt_10}
                                    value={form.insights ?? ''}
                                    onChange={(v) => update('insights', v)}
                                />

                                <CustomButton
                                    label='Submit Feedback'
                                    containerStyle={styles.mt_20}
                                    onPress={handleSubmit}
                                    disabled={!isValid}
                                    loading={submitLoader}
                                />
                            </KeyboardAwareScrollView>
            }
        </View>
    )
}

export default OrderReviewForm


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingBottom: 10,
    },
    content: {
        flex: 1,
        paddingBottom: 30,
        paddingHorizontal: 15,
        justifyContent: 'center'
    },
    scroll: {
        flexGrow: 1,
        paddingBottom: 30,
        paddingHorizontal: 15,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.black
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.black,
        marginTop: 5
    },
    mt_20: {
        marginTop: 20
    },
    mt_10: {
        marginTop: 10
    },
    orderView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderColor: colors.grey8,
        borderWidth: 1,
        borderRadius: 100,
        alignSelf: 'flex-start',
        gap: 5,
        marginTop: 10
    },
    box: {
        width: 20,
        height: 20
    },
    order: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black
    },
    bluetick: {
        width: 50,
        height: 50
    },
    thankyou: {
        width: 150,
        height: 50,
        marginTop: 10
    },
    messagebox: {
        backgroundColor: colors.white,
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 25,
        borderRadius: 8,
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 4,
                spreadDistance: 1,
                color: colors.grey19,
            },
        ],
    },
    h1: {
        fontFamily: fonts.bold,
        fontSize: 20,
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
    h2: {
        fontFamily: fonts.semiBold,
        fontSize: 11,
        color: colors.grey2,
        textAlign: 'center',
        marginTop: 5
    }
})