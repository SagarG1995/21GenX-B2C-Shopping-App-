import { View, StyleSheet, ImageBackground } from 'react-native'
import React from 'react'
import { colors } from '../../../shared/constants/colors'
import { images } from '../../../shared/constants/images'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'
import Header from '../component/Header'
import WalletBalanceInfo from '../component/WalletBalanceInfo'
import WallletTransactionHistory from '../component/WallletTransactionHistory'

const Wallet = () => {
    return (
        <View style={styles.container}>
            <ImageBackground source={images.walletheader} style={styles.header} resizeMode='stretch'>
                <Header transparentHeader />
            </ImageBackground>
            <View style={styles.body}>
                <WalletBalanceInfo />
                <WallletTransactionHistory />
            </View>
        </View>
    )
}

export default Wallet


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    header: {
        height: SCREEN_HEIGHT * 0.3,
        width: '100%',
    },
    body: {
        flex: 1,
        paddingHorizontal: 15,
    }
})