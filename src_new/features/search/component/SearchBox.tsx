import { View, StyleSheet, Image, Text, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomInput from '../../../shared/component/CustomInput'
import { fonts } from '../../../shared/constants/fonts'
import { useNavigation } from '@react-navigation/native'

interface SearchBox {
    editable?: boolean
    value?: string,
    onChangeText?: (e: string) => void
    onSubmitEditing?: (e: string) => void
}
const SearchBox: FC<SearchBox> = ({
    value,
    onChangeText,
    onSubmitEditing,
    editable = true
}) => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <View style={styles.button}>
                <Image source={icons.search} style={styles.icon} resizeMode='contain' />
                {
                    editable ?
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
                            rightIcon={value ? <Image source={icons.cross2} resizeMode='contain' style={styles.icon} /> : null}
                            onPressRightButton={() => onChangeText?.('')}
                        />
                        :
                        <TouchableOpacity style={styles.textContainer} onPress={() => navigation.goBack()}>
                            <Text style={styles.text} numberOfLines={1} >{value}</Text>
                        </TouchableOpacity>
                }
                {/*  */}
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
        paddingLeft: 8,
        backgroundColor: colors.grey24
    },
    icon: {
        width: ms(20),
        height: ms(20),
    },
    textContainer: {
        flex: 1,
        paddingVertical: ms(10),
        // backgroundColor: 'red'
    },
    text: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        marginLeft: 10,
        textTransform: 'capitalize'
    }
})