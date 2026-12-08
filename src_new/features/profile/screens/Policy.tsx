import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useRoute } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { endpoints } from '../../../api/endpoints'
import PolicyWebViewRenderer from '../component/PolicyWebViewRenderer'
import { getPolicyUrl } from '../profileApi'
import FullScreenLoader from '../../../shared/component/FullScreenLoader'

const Policy = () => {

    const policyType = useRoute<any>().params?.type
    const [heading, setHeading] = useState('')
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(false)




    const getPolicy = useCallback(async (url: string) => {
        setLoading(true)
        const res = await getPolicyUrl(url)
        setLoading(false)
        // console.log(res);
        if (res?.success) {
            setData(res?.data)
        }
    }, [])


    useEffect(() => {
        if (policyType === 'cancellation') {
            setHeading('Cancellation and Refund Policy')
            getPolicy(endpoints.refundcancellation)
        }
        if (policyType === 'privacy') {
            setHeading('Privacy Policy')
            getPolicy(endpoints.privacypolicy)
        }
        if (policyType === 'terms') {
            setHeading('Terms & Conditions')
            getPolicy(endpoints.termsOfUse)
        }
        if (policyType === 'warranty') {
            setHeading('Warranty Policy')
            getPolicy(endpoints.warranty)
        }
        if (policyType === 'shipping') {
            setHeading('Shipping Policy')
            getPolicy(endpoints.shippingPolicy)
        }
    }, [getPolicy, policyType])



    return (
        <View style={styles.container}>
            <Header heading={heading} />
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {
                    (data && data.length > 0) &&
                    data.map((item: any, index: number) =>
                        <View style={{ flex: 1, marginTop: 10, }} key={index + '_policy'} >
                            <Text style={styles.heading}>{item?.heading}</Text>
                            <PolicyWebViewRenderer
                                html={item?.about}
                            />
                        </View>
                    )
                }
            </ScrollView>

            {
                loading &&
                <FullScreenLoader />
            }
        </View>
    )
}

export default Policy


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingVertical: 15
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.black,
        marginBottom: 15
    }
})