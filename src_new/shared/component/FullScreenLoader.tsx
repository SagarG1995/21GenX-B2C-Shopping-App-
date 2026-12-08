import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import FastImage from '@d11/react-native-fast-image'
import { gif } from '../constants/gif'
import { SCREEN_WIDTH } from '../constants/dimensions'
import { colors } from '../constants/colors'

const FullScreenLoader = () => {
    return (
        <View style={styles.container}>
            <FastImage
                source={gif.xloader}
                style={{
                    width: SCREEN_WIDTH / 3.5,
                    height: SCREEN_WIDTH / 3.5,
                    borderRadius: SCREEN_WIDTH / 2.5
                }}
                resizeMode='contain'
            />
        </View>
    )
}

export default memo(FullScreenLoader)
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.transparentBlack,
        justifyContent: 'center',
        alignItems: 'center'
    }
})