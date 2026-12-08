import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { useAppSelector } from '../../../redux/store'
import HeadingSection from '../component/HeadingSection'
import { ms, nf } from '../../constants/scale'
import CacheImage from '../../component/CacheImage'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { colors } from '../../constants/colors'
import { fonts } from '../../constants/fonts'
import { useNavigation } from '@react-navigation/native'

interface UtilityTemplate1Interface {
    sectionId?: string
}

const UtilityTemplate1: FC<UtilityTemplate1Interface> = ({
    sectionId = ''
}) => {
    const navigation = useNavigation<any>()
    const { cmsData } = useAppSelector(state => state.home)
    const utilityTemplate1 = cmsData?.[sectionId]
    // console.log(utilityTemplate1);

    const aspectRatio = useImageAspectRatio(utilityTemplate1?.utilities?.[0]?.app_logo || '') || 1

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.imageContainer} onPress={() => navigation.navigate('productlist', { utility_tag: item?.name, pageTitle: item?.name })}>
                <CacheImage
                    uri={item?.app_logo}
                    style={[styles.image, { aspectRatio }]}
                    resizeMode="contain"
                />
                {(item?.name) && (
                    <View style={styles.labelContainer}>
                        <Text style={styles.label} numberOfLines={3}>
                            {item?.name}
                        </Text>
                    </View>
                )}
            </TouchableOpacity>
        )
    }, [aspectRatio, navigation])


    const separator = useCallback(() => {
        return <View style={styles.separator} />
    }, [])


    // if (!utilityTemplate1?.utilities) return null
    return (
        <View style={styles.container}>
            {
                utilityTemplate1 &&
                <View style={styles.content}>
                    <HeadingSection
                        heading={utilityTemplate1?.subHeading}
                        subHeading={utilityTemplate1?.heading}
                        tintColor={colors.white}
                        headingStyle={{
                            color: colors.white,
                            textTransform: 'uppercase'
                        }}
                        subHeadingStyle={{
                            color: colors.white,
                        }}
                    />
                    <FlatList
                        data={utilityTemplate1?.utilities}
                        renderItem={renderItem}
                        keyExtractor={(item) => item?.app_logo}
                        numColumns={3}
                        ItemSeparatorComponent={separator}
                        style={{ marginTop: ms(20) }}
                        contentContainerStyle={styles.listContainerStyle}
                        showsHorizontalScrollIndicator={false}
                        columnWrapperStyle={{
                            justifyContent: 'space-evenly'
                        }}
                    />
                </View>
            }
        </View>
    )
}

export default memo(UtilityTemplate1)

const styles = StyleSheet.create({
    container: {

    },
    content: {
        backgroundColor: colors.black,
        paddingTop: ms(20),
        paddingBottom: ms(30)
    },
    listContainerStyle: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
    },
    separator: {
        marginTop: ms(16)
    },
    imageContainer: {
        width: SCREEN_WIDTH / 3.5,
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
    },
    labelContainer: {
        position: 'absolute',
        width: '100%',
        bottom: 0,
        paddingVertical: 5,
        backgroundColor: colors.transparentBlack
    },
    label: {
        flexShrink: 1,
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.white,
        textAlign: 'center',
        letterSpacing: 0.4
    }
})