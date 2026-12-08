import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { useAppSelector } from '../../../redux/store'
import HeadingSection from '../component/HeadingSection'
import CacheImage from '../../component/CacheImage'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { ms } from '../../constants/scale'
// import { useNavigation } from '@react-navigation/native'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { useNavigation } from '@react-navigation/native'


interface DebutBrandSectionInterface {
    sectionId?: string
}

const DebutBrandSection: FC<DebutBrandSectionInterface> = ({
    sectionId = ''
}) => {

    const navigation = useNavigation<any>();
    const { cmsData } = useAppSelector(state => state.home)
    const debutBrandSection = cmsData?.[sectionId]

    const bannerAspectRatio = useImageAspectRatio(debutBrandSection?.banner) || 1;
    const brandAspectRatio = useImageAspectRatio(debutBrandSection?.brands?.[0]?.new_arrival_banner) || 1;

    const onPress = useCallback(async (data: any) => {
        if (data?.slug) {
            navigation.navigate('individualbrand', { brand_slug: data?.slug })
        }
    }, [navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
                <CacheImage
                    uri={item?.new_arrival_banner}
                    style={[styles.brandImage, { aspectRatio: brandAspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [brandAspectRatio, onPress])

    const separator = () => <View style={styles.separator} />


    // if (!debutBrandSection) { return null }
    return (
        <View style={styles.container}>
            {
                !debutBrandSection?.banner &&
                <HeadingSection
                    heading={debutBrandSection?.sub_heading}
                    subHeading={debutBrandSection?.heading}
                    headingStyle={{
                        textTransform: 'uppercase'
                    }}
                />
            }
            {
                debutBrandSection?.banner &&
                <TouchableOpacity style={[styles.bannerImageContainer, { aspectRatio: bannerAspectRatio }]}>
                    <CacheImage uri={debutBrandSection?.banner} style={styles.bannerImage} resizeMode="contain" />
                </TouchableOpacity>
            }

            <FlatList
                data={debutBrandSection?.brands}
                keyExtractor={(item, index) => item?._id + index}
                renderItem={renderItem}
                horizontal
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 25,
                }}
                windowSize={4}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                removeClippedSubviews
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    )
}

export default memo(DebutBrandSection)

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(15),
        // backgroundColor: 'pink'
    },
    bannerImageContainer: {
        width: '70%',
        alignSelf: 'flex-end',
    },
    listContainer: {
        flexGrow: 1,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
    },
    card: {
        borderRadius: 10,
        overflow: 'hidden',
        width: SCREEN_WIDTH * 0.32
    },
    brandImage: {
        width: '100%'
    },
    separator: {
        marginRight: 8
    }
})