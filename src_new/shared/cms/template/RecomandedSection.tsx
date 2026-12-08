
import { View, StyleSheet, TouchableOpacity, Linking, FlatList } from 'react-native'
import React, { FC, useCallback } from 'react'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import HeadingSection from '../component/HeadingSection'
import CacheImage from '../../component/CacheImage'
import { DEVICE_WIDTH } from '../../../../src/utils/variables'
import { useAppSelector } from '../../../redux/store'
import { ms } from '../../constants/scale'
import { showToast } from '../../utils/toastConfig'

interface RecomandedSectionInterface {
    sectionId?: string
}

const RecomandedSection: FC<RecomandedSectionInterface> = ({
    sectionId = ''
}) => {
    const { cmsData } = useAppSelector(state => state.home)
    const recomandedSection = cmsData?.[sectionId]

    const aspectRatio = useImageAspectRatio(recomandedSection?.slider?.[0]?.image_url || '') || 1
    const aspectRatio2 = useImageAspectRatio(recomandedSection?.slider?.[0]?.mob_image_url || '') || 1
    const aspectRatio3 = useImageAspectRatio(recomandedSection?.slider?.[1]?.mob_image_url || '') || 1

    const onPress = (url: string) => {
        // console.log(url);

        try {
            Linking.openURL(url).catch(() => {
                showToast('error', 'Invalid Link.')
            })
        } catch (error) {
            showToast('error', JSON.stringify(error))
        }
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.h_cardImageContainer} onPress={() => onPress(item?.app_url)}>
                <CacheImage
                    uri={item?.image_url}
                    style={[styles.h_image, { aspectRatio }]}
                    resizeMode='contain'
                />
            </TouchableOpacity>
        )
    }, [aspectRatio])

    const separator = useCallback(() => <View style={{ marginRight: 8 }} />, [])

    return (
        <View style={styles.container}>
            <HeadingSection
                heading={recomandedSection?.tagline}
                subHeading={recomandedSection?.heading}
                headingStyle={{
                    textTransform: 'uppercase'
                }}
            />
            {
                recomandedSection ?
                    recomandedSection?.showInLiner ?
                        <FlatList
                            data={recomandedSection?.slider}
                            keyExtractor={(item, index) => item?.image_url || index + ''}
                            renderItem={renderItem}
                            horizontal
                            style={{ marginTop: 25 }}
                            showsHorizontalScrollIndicator={false}
                            ItemSeparatorComponent={separator}
                            contentContainerStyle={styles.listContainer}
                        />
                        :
                        <>
                            <View style={[styles.row, { marginTop: 15, paddingHorizontal: ms(15) }]}>
                                {
                                    recomandedSection?.slider?.[0]?.mob_image_url &&
                                    <TouchableOpacity style={styles.cardImageContainer} onPress={() => onPress(recomandedSection?.slider?.[0]?.app_url)}>
                                        <CacheImage
                                            uri={recomandedSection?.slider?.[0]?.mob_image_url}
                                            style={[styles.image, { aspectRatio: aspectRatio2 }]}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>
                                }
                                {
                                    recomandedSection?.slider?.[1]?.mob_image_url &&
                                    <TouchableOpacity style={styles.cardImageContainer2} onPress={() => onPress(recomandedSection?.slider?.[1]?.app_url)}>
                                        <CacheImage
                                            uri={recomandedSection?.slider?.[1]?.mob_image_url}
                                            style={[styles.image, { aspectRatio: aspectRatio3 }]}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>
                                }
                            </View>
                            <View style={[styles.row, { marginTop: 10, paddingHorizontal: ms(15) }]} >
                                {
                                    recomandedSection?.slider?.[3]?.mob_image_url &&
                                    <TouchableOpacity style={styles.cardImageContainer2} onPress={() => onPress(recomandedSection?.slider?.[3]?.app_url)}>
                                        <CacheImage
                                            uri={recomandedSection?.slider?.[3]?.mob_image_url}
                                            style={[styles.image, { aspectRatio: aspectRatio3 }]}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>
                                }
                                {
                                    recomandedSection?.slider?.[2]?.mob_image_url &&
                                    <TouchableOpacity style={styles.cardImageContainer} onPress={() => onPress(recomandedSection?.slider?.[2]?.app_url)}>
                                        <CacheImage
                                            uri={recomandedSection?.slider?.[2]?.mob_image_url}
                                            style={[styles.image, { aspectRatio: aspectRatio2 }]}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>
                                }
                            </View>
                        </>
                    :
                    null
            }
        </View>
    )
}

export default RecomandedSection

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15)
    },
    h_cardImageContainer: {
        width: (DEVICE_WIDTH) / 3.8,
        overflow: 'hidden',
    },
    h_image: {
        width: '100%'
    },
    cardImageContainer: {
        width: '53%',
        borderRadius: 8,
        overflow: 'hidden',
    },
    cardImageContainer2: {
        width: '44%',
        borderRadius: 8,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
    }
})