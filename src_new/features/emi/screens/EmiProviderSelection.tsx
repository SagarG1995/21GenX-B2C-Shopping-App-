import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useAppSelector } from '../../../redux/store'
import { formatPrice } from '../../../shared/utils/formatPrice'
import PlanSelectionCheckout from '../component/PlanSelectionCheckout'
import { getChcekoutEmiPlans } from '../emiApi'
import CustomButton from '../../../shared/component/CustomButton'
import CardOptions from '../../payment/component/CardOptions'
import { StackActions, useNavigation } from '@react-navigation/native'
import { showToast } from '../../../../src/utils/toast'
import EmiPlansSkeleton from '../../../shared/skeleton/EmiPlansSkeleton'

const EmiProviderSelection = () => {

    const navigation = useNavigation()
    const { cartMetaData } = useAppSelector(state => state?.cart)
    const { paymentMode } = useAppSelector(state => state?.payment)
    const { selectedEmiPlanData } = useAppSelector(state => state?.emi)

    const [step, setStep] = useState(1)
    const [loading, setLoaing] = useState(false)

    const getPlans = useCallback(async () => {
        setLoaing(true)
        await getChcekoutEmiPlans(cartMetaData?.grand_total || 0)
        setLoaing(false)
    }, [cartMetaData?.grand_total])

    useEffect(() => {
        getPlans()
    }, [getPlans, cartMetaData?.grand_total])

    const onPressContinue = useCallback(() => {
        if (step === 1) {
            setStep(prev => prev + 1)
        }
        else if (step === 2) {
            if (paymentMode?.mode === 'emi') {
                navigation.dispatch(StackActions.popTo('checkout'))
            } else {
                showToast('error', 'Please Choose card to preceed.')
            }
        }
    }, [step, paymentMode?.mode, navigation])


    return (
        <View style={styles.container}>
            <Header />


            <ScrollView contentContainerStyle={styles.scroll}>

                {
                    step === 1 &&
                    <>
                        <View style={styles.order}>
                            <View style={{ flex: 1 }} >
                                <Text style={styles.orderSubHeading}>ORDER VALUE</Text>
                                <Text style={styles.orderPrice}>₹{formatPrice(cartMetaData?.grand_total)}</Text>
                            </View>
                            <Text style={styles.greenLabel}>ꪜ EMI available</Text>
                        </View>
                        {
                            loading ?
                                <EmiPlansSkeleton />
                                :
                                <PlanSelectionCheckout />
                        }
                    </>
                }
                {
                    step === 2 &&
                    <>
                        <View style={[styles.order]}>
                            <View style={{ flex: 1 }} >
                                <Text style={[styles.orderPrice, { fontSize: nf(20), marginTop: 0 }]}>
                                    ₹{formatPrice(selectedEmiPlanData?.monthly)} x {selectedEmiPlanData?.tenure} month
                                </Text>
                                <Text style={[styles.orderSubHeading, styles.mt_10]}>
                                    {selectedEmiPlanData?.bankname} , {selectedEmiPlanData?.interestrate} % p.a.
                                </Text>
                            </View>
                            <Text style={styles.blueLabel} onPress={() => setStep(1)}>CHANGE</Text>
                        </View>
                        <CardOptions
                            isEMI
                            expanded
                            containerStyle={{
                                marginTop: 0
                            }}
                        />
                    </>
                }
            </ScrollView>
            {
                !loading &&
                <View style={styles.footerButton}>
                    <CustomButton
                        label={step === 1 ? 'Continue To Card Details' : 'Continue'}
                        onPress={onPressContinue}
                    />
                </View>
            }
        </View>
    )
}

export default EmiProviderSelection

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    mt_10: {
        marginTop: 10
    },
    mt_20: {
        marginTop: 20
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingTop: 15
    },
    order: {
        backgroundColor: colors.grey41,
        padding: 10,
        borderRadius: 10,
        flexDirection: 'row',
    },
    orderSubHeading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.grey7
    },
    orderPrice: {
        fontFamily: fonts.bold,
        fontSize: nf(20),
        color: colors.black,
        marginTop: 8
    },
    greenLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(10),
        color: colors.green1,
    },
    footerButton: {
        paddingHorizontal: 15,
        paddingVertical: 15
    },
    blueLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(10),
        color: colors.blue1,
        textDecorationLine: 'underline'
    }
})