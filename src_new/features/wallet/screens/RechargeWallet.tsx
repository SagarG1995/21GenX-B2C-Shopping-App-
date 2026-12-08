import { View, Text, StyleSheet, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { images } from '../../../shared/constants/images'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import CustomInput from '../../../shared/component/CustomInput'
import { walletnotes } from '../notes'
import FooterButtons from '../component/FooterButtons'
import EmptyPage from '../../../shared/component/EmptyPage'

const RechargeWallet = () => {
    const amountSugg = ['100', '500', '1000']

    const [amount, setAmount] = useState('500')
    const [paymentStatus, setPaymentStatus] = useState<any>(null)

    return (
        <View style={styles.container}>
            <Header heading='Recharge Wallet' />
            {
                paymentStatus?.success ?
                    <EmptyPage page='wallet-success' data={{ amount: amount }} />
                    :
                    paymentStatus?.success === false ?
                        <EmptyPage page='wallet-failed' data={{ amount: amount, reason: paymentStatus?.reason }} style={{ width: 290, height: 250 }} onRetry={() => setPaymentStatus(null)} />
                        :
                        <ScrollView contentContainerStyle={styles.scroll}>
                            <View style={styles.card}>
                                <Image source={images.cashhand} resizeMode='contain' style={styles.image} />
                                <Text style={styles.heading}>Select Amount</Text>
                                <View style={[styles.row, { justifyContent: 'center', marginTop: 15, gap: 15 }]}>
                                    {
                                        amountSugg.map((item) =>
                                            <CustomButton
                                                label={'+' + item}
                                                key={item}
                                                labelStyle={[styles.suggLabel, item === amount && styles.activeSuggLabel]}
                                                containerStyle={[styles.suggButton, item === amount && styles.activeSuggButton]}
                                                onPress={() => setAmount(item)}
                                            />
                                        )
                                    }
                                </View>
                                <CustomInput
                                    value={amount}
                                    label={'Enter the Amount you want to add'}
                                    placeholder='Enter Amount'
                                    keyboardType={'number-pad'}
                                    containerStyle={{
                                        marginTop: 35,
                                    }}
                                    inputContainer={{
                                        marginTop: 15,
                                    }}
                                    onChangeText={setAmount}
                                />
                                {
                                    Number(amount) < 100 &&
                                    <Text style={[styles.suggLabel, styles.error]}>Minimum Recharge Amount Is ₹100</Text>
                                }
                                <Text style={[styles.noteHeading]}>Note:</Text>
                                <View style={{ paddingHorizontal: 15 }}>
                                    {
                                        walletnotes.map((item, index) =>
                                            <View style={[styles.row, { marginTop: 5 }]} key={index + '_wn'}>
                                                <Text style={styles.bullet}>⚫</Text>
                                                <Text style={styles.note}>{item}</Text>
                                            </View>
                                        )
                                    }
                                </View>
                            </View>
                        </ScrollView>
            }
            {
                paymentStatus === null &&
                <FooterButtons
                    amount={amount}
                    onPaymentProcessed={setPaymentStatus}
                />
            }
        </View>
    )
}

export default RechargeWallet

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    scroll: {
        flexGrow: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    card: {
        padding: 10,
        backgroundColor: colors.white,
        marginTop: 10,
        marginHorizontal: ms(15),
        borderRadius: 8
    },
    image: {
        width: ms(100),
        height: ms(100),
        alignSelf: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.black,
        textAlign: 'center',
        marginTop: 15
    },
    suggButton: {
        width: 64,
        height: 36,
        backgroundColor: colors.white,
        borderColor: colors.grey25,
        borderWidth: 1,
    },
    activeSuggButton: {
        backgroundColor: colors.black,
    },
    suggLabel: {
        fontFamily: fonts.medium,
        color: colors.black,
        fontSize: nf(12)
    },
    activeSuggLabel: {
        color: colors.white
    },
    noteHeading: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black,
        marginTop: 30
    },
    bullet: {
        flex: 0.05,
        fontSize: 3,
        color: colors.black
    },
    note: {
        flex: 0.85,
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    },
    error: {
        color: colors.red1,
        marginTop: 4
    }
})