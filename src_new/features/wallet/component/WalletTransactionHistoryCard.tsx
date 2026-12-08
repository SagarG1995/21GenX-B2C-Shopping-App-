import { View, Text, StyleSheet, Image } from 'react-native'
import React, { FC, memo, useEffect, useState } from 'react'
import moment from 'moment'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'

interface WalletTransactionHistoryCardInterface {
    data?: any,
    index?: number
}

const WalletTransactionHistoryCard: FC<WalletTransactionHistoryCardInterface> = ({
    data = null,
    index
}) => {

    const [label, setLabel] = useState('')
    const [amount, setAmount] = useState(0)
    const [icon, setIcon] = useState(icons?.greentick)

    useEffect(() => {
        if (data?.type === 'credit') {
            setLabel('Credit of')
            setAmount(data?.amount)
            setIcon(icons?.greentick)
        }
        if (data?.type === 'debit') {
            setLabel('Debit of')
            setAmount(data?.amount)
            setIcon(icons?.minus)
        }
        if (data?.type === 'failed') {
            setLabel('Failed of')
            setAmount(data?.amount)
            setIcon(icons?.cross2)
        }
        if (data?.type === 'refund') {
            setLabel('Refund of')
            setAmount(data?.amount)
            setIcon(icons?.greentick)
        }
    }, [data?.amount, data?.type])

    if (!data) { return null }

    return (
        <View style={[styles.container, index === 0 && { marginTop: 0 }]}>
            <View style={styles.row}>
                <Image source={icon} style={{ width: 24, height: 24 }} resizeMode="contain" />
                <View style={styles.textContainer} >
                    <Text style={styles.label} numberOfLines={1} allowFontScaling={false} ellipsizeMode="tail">
                        {label}{' '}
                        <Text style={[{ color: colors.green1 }]} numberOfLines={1}>
                            ₹{amount}{' '}
                        </Text>
                        {data?.status}
                    </Text>
                    <Text style={styles.label2} numberOfLines={1} ellipsizeMode="tail">
                        Transaction id: <Text style={{ fontFamily: fonts.regular }}>{data?.transaction_id}</Text>
                    </Text>
                </View>
                <Text style={styles.time} numberOfLines={1} adjustsFontSizeToFit>
                    {moment(data?.created_at).format('DD MMM YYYY hh:mm A')}
                </Text>
            </View>
        </View>
    )
}

export default memo(WalletTransactionHistoryCard)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        justifyContent: 'space-between',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1
    },
    textContainer: {
        marginLeft: 8,
        flex: 1,
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.black,
        flexShrink: 1,
        maxWidth: '90%'
    },
    label2: {
        fontFamily: fonts.bold,
        fontSize: 11,
        color: colors.grey23,
        marginTop: 3
    },
    time: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.grey28,
    }
})