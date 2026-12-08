import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC } from 'react'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../component/CacheImage'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { ms, nf } from '../../constants/scale'
import HeadingSection from '../component/HeadingSection'
import { fonts } from '../../constants/fonts'
import { colors } from '../../constants/colors'

interface WFHTemplate1Interface {
    sectionId?: string
}

const WFHTemplate1: FC<WFHTemplate1Interface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state?.home)
    const wfhTemplate1: any = cmsData?.[sectionId] || null

    const bannerAspectRatio = useImageAspectRatio(wfhTemplate1?.banner) || 1
    const catAspectRatio = useImageAspectRatio(wfhTemplate1?.parentCategory?.[0]?.image) || 1


    // if (!wfhTemplate1) { return null }
    return (
        <View style={styles.container}>
            <HeadingSection
                heading={wfhTemplate1?.subHeading}
                subHeading={wfhTemplate1?.heading}
                headingStyle={{
                    textTransform: 'uppercase'
                }}
            />
            {
                wfhTemplate1?.banner &&
                <TouchableOpacity style={styles.bannerContainer} activeOpacity={0.8}>
                    <CacheImage
                        uri={wfhTemplate1?.banner}
                        resizeMode="contain"
                        style={[styles.banner, { aspectRatio: bannerAspectRatio }]}
                    />
                </TouchableOpacity>
            }
            {
                wfhTemplate1?.parentCategory?.length > 0 &&
                <View style={[styles.gridRow,]}>
                    {
                        wfhTemplate1?.parentCategory?.map((item: any) =>
                            <TouchableOpacity key={item?._id} style={styles.catImageContainer}>
                                <CacheImage uri={item?.image} style={[styles.catImage, { aspectRatio: catAspectRatio }]} resizeMode="contain" />
                                <View style={styles.labelContainer}>
                                    <Text style={styles.label} numberOfLines={2}>{item?.name}</Text>
                                </View>
                            </TouchableOpacity>
                        )
                    }
                </View>
            }
        </View>
    )
}

export default WFHTemplate1

const styles = StyleSheet.create({
    container: {
        // paddingHorizontal: ms(15),
        overflow: 'hidden',
    },
    bannerContainer: {
        height: (SCREEN_WIDTH - ms(15)) * 0.48,
        alignSelf: 'center',
        borderRadius: 10,
        overflow: 'hidden',
        marginTop: 15
    },
    banner: {
        width: '100%',
        height: '100%',
    },
    gridRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly'
    },
    catImageContainer: {
        width: (SCREEN_WIDTH - ms(15) * 3) / 2,
        height: 80,
        overflow: 'hidden',
        borderRadius: 10,
        marginTop: ms(15),
    },
    catImage: {
        width: '100%',
        height: '100%'
    },
    labelContainer: {
        position: 'absolute',
        zIndex: 9,
        bottom: 0,
        width: '100%',
        paddingVertical: 2,
        justifyContent: 'center',
        backgroundColor: colors.transparentBlack
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(11),
        color: colors.white,
        textAlign: 'center'
    }
})
