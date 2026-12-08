import { View, Text, StyleSheet, Image } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { useRoute } from '@react-navigation/native'
import { useAppSelector } from '../../../redux/store'
import { getEmiPlans, getGeneralEmiInfo } from '../../emi/emiApi'
import EmiBottomSheet from '../../emi/component/EmiBottomSheet'

interface EmiCard {

}

const EmiCard = () => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const [minimumEmi, setMinimumEmi] = useState(0)
    const [topBanks, setTopBanks] = useState<any[]>([])
    const [banks, setbanks] = useState<any[]>([])
    const [openEmiModal, setOpenModal] = useState(false)


    const getGeneralInfo = useCallback(async () => {
        const res = await getGeneralEmiInfo(productDetailsMeta?.inventory?.list_price || 0)
        if (res?.success) {
            const b: any[] = res?.data?.banks ?? []
            const allPlans = b.flatMap((bank: { plans: any[]; bankCode: any; bankName: any }) =>
                bank.plans.map((plan: any) => ({
                    bankCode: bank.bankCode,
                    bankName: bank.bankName,
                    ...plan,
                })),
            );
            // top banks
            const topbanks = b.slice(0, 3).flatMap((bank: any) => bank?.bankName?.split(' ')[0])
            // lowest emi amount
            const lowestAmount =
                allPlans.reduce((lowest: { monthlyAmount: any }, current: { monthlyAmount: any }) =>
                    Number(current.monthlyAmount) < Number(lowest.monthlyAmount)
                        ? current
                        : lowest,
                )
            setMinimumEmi(lowestAmount?.monthlyAmount || 0)
            setTopBanks(topbanks)
        }
    }, [productDetailsMeta?.inventory?.list_price])

    const getPlans = useCallback(async () => {
        const res = await getEmiPlans(productDetailsMeta?.inventory?.list_price || 0)
        if (res?.success) {
            const b: any[] = res?.data?.banks ?? []
            const structuredData = b.map((bank: { plans: any[]; bankCode: any; bankName: any }) => {

                const obj = {
                    bankCode: bank?.bankCode,
                    bankName: bank?.bankName,
                    plans: bank?.plans?.flatMap(i => {
                        return {
                            ...i,
                            actualPrice: productDetailsMeta?.inventory?.list_price
                        }
                    })
                }
                return obj
            });
            setbanks(structuredData)
        }
    }, [productDetailsMeta?.inventory?.list_price])

    useEffect(() => {
        getGeneralInfo()
        getPlans()
    }, [getGeneralInfo, getPlans, productDetailsMeta.inventory.list_price])


    if (productDetailsMeta?.inventory?.list_price <= 3000) {
        return null
    }

    return (
        <>
            <View style={styles.container}>
                <View style={styles.rowBetween}>
                    <Text style={styles.heading}>EMI from ₹{minimumEmi.toFixed(0)}/month</Text>
                    <Text style={styles.link} onPress={() => setOpenModal(true)}>View plans</Text>
                </View>
                <View style={[styles.rowBetween, { marginTop: 15 }]}>
                    {
                        topBanks?.length > 0 &&
                        <View style={styles.row}>
                            {
                                topBanks?.map(bank =>
                                    <View style={styles.bank} key={bank}>
                                        <Text style={styles.bankLabel}>{bank}</Text>
                                    </View>
                                )
                            }
                            <Text style={styles.bankLabel}>& more</Text>
                        </View>
                    }
                    <View style={styles.row}>
                        <Image source={icons.shield} resizeMode='contain' style={styles.shield} />
                        <Text style={styles.bankLabel}> Razorpay verified</Text>
                    </View>
                </View>
            </View>
            {
                openEmiModal &&
                <EmiBottomSheet banks={banks} onClose={() => setOpenModal(false)} />
            }
        </>
    )
}

export default memo(EmiCard)

const styles = StyleSheet.create({
    container: {
        marginTop: 15,
        borderColor: colors.grey1,
        borderWidth: 1,
        borderRadius: 8,
        padding: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black
    },
    link: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.blue1
    },
    bank: {
        backgroundColor: colors.grey37,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
        marginRight: 5
    },
    bankLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.grey10
    },
    shield: {
        width: 15,
        height: 15
    }
})