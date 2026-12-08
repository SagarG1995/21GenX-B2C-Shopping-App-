import { View, StyleSheet, } from 'react-native'
import React, { useEffect } from 'react'
import { colors } from '../../shared/constants/colors'
import { ms } from '../../shared/constants/scale'
import { gif } from '../../shared/constants/gif'
import FastImage from '@d11/react-native-fast-image'
import { useAppSelector } from '../../redux/store'
import { getOrCreateUUID } from '../../shared/utils/uuid'

const Splash = () => {

    const { isLoggedIn } = useAppSelector(s => s?.auth)



    useEffect(() => {
        if (!isLoggedIn) {
            getOrCreateUUID()
        }
    }, [isLoggedIn])

    return (
        <View style={styles.container}>
            <FastImage
                source={gif.xloader}
                style={styles.logo}
                resizeMode="contain"
            />
        </View>
    )
}

export default Splash

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    logo: {
        width: ms(100),
        height: ms(100),
        borderRadius: 50
    }
})
