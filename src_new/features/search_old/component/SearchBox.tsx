import { View, StyleSheet, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { ms } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomInput from '../../../shared/component/CustomInput'

interface SearchBox {
    value?: string,
    onChangeText?: (e: string) => void
    onSubmitEditing?: (e: string) => void
}
const SearchBox: FC<SearchBox> = ({
    value,
    onChangeText,
    onSubmitEditing
}) => {

    return (
        <View style={styles.container}>
            <View style={styles.button}>
                <Image source={icons.search} style={styles.icon} resizeMode='contain' />
                <CustomInput
                    value={value}
                    placeholder='Search with product, category...'
                    containerStyle={{
                        flex: 1,
                    }}
                    inputContainer={{
                        borderWidth: 0
                    }}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                />
            </View>
        </View>
    )
}

export default memo(SearchBox)

const styles = StyleSheet.create({
    container: {
        height: ms(40),
        marginTop: ms(16),
        marginBottom: ms(15)
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        marginHorizontal: ms(16),
        borderRadius: 8,
        alignItems: 'center',
        paddingHorizontal: 8,
        backgroundColor: colors.grey24
    },
    icon: {
        width: ms(20),
        height: ms(20)
    },
})