import { View, StyleSheet, FlatList, Text } from 'react-native'
import React, { useCallback } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import Recommended from '../component/Recommended'
import { ms } from '../../../shared/constants/scale'
import CardOptions from '../component/CardOptions'
import BankOptions from '../component/BankOptions'
import WalletOptions from '../component/WalletOptions'
import CodOptions from '../component/CodOptions'
import { useRoute } from '@react-navigation/native'
import EmiOptions from '../component/EmiOptions'

const PaymentMethods = () => {

    const showCOD = useRoute<any>()?.params?.showcod ?? false


    const listHeader = useCallback(() => {
        return (
            <View>
                <Recommended />
                <CardOptions />
                {/* <OtherUpiOptions /> */}
                <BankOptions />
                <WalletOptions />
                <EmiOptions />
                {/* <Text onPress={() => {
                    navigation.dispatch(StackActions.popTo('home'))
                }}>Back</Text> */}

                {
                    showCOD &&
                    <CodOptions />
                }
            </View>
        )
    }, [showCOD])

    return (
        <View style={styles.container}>
            <Header />

            <FlatList
                data={[]}
                keyExtractor={(_, i) => i + ''}
                renderItem={null}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={listHeader}
            />
        </View>
    )
}

export default PaymentMethods


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingTop: ms(10),
        paddingBottom: ms(30)
    }
})