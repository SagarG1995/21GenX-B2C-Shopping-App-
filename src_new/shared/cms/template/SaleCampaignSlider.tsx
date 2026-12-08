import { View, StyleSheet, FlatList, TouchableOpacity, Linking, Alert } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { useAppSelector } from '../../../redux/store'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import CacheImage from '../../component/CacheImage'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { ms } from '../../constants/scale'

interface SaleCampaignSliderInterface {
    sectionId?: string
}

const SaleCampaignSlider: FC<SaleCampaignSliderInterface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state?.home)
    const saleCampaignSlider: any = cmsData?.[sectionId] || null

    const totalItems = saleCampaignSlider?.slider?.length ?? 0;
    const itemsPerScreen = Math.min(totalItems, 3);
    const ITEM_WIDTH =
        (SCREEN_WIDTH -
            ms(15) * 2 -
            ms(8) * (itemsPerScreen - 1)) /
        itemsPerScreen;

    const aspectRatio = useImageAspectRatio(saleCampaignSlider?.slider?.[0]?.mob_image_url) || 1

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.imageContainer, { width: ITEM_WIDTH }]} onPress={() => {
                // console.log(item);
                // Alert.alert(item?.app_url)
                Linking.openURL(item?.app_url)
            }}>
                <CacheImage
                    uri={item?.mob_image_url}
                    style={[styles.image, { aspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [ITEM_WIDTH, aspectRatio])

    const separator = useCallback(() => {
        return <View style={styles.separator} />
    }, [])

    // if (!saleCampaignSlider) {
    //     return null
    // }
    // console.log(saleCampaignSlider);

    return (
        <View style={styles.container}>
            {
                saleCampaignSlider?.slider?.length > 0 &&
                <FlatList
                    data={saleCampaignSlider?.slider}
                    renderItem={renderItem}
                    keyExtractor={(item) => item?.mob_image_url}
                    horizontal
                    ItemSeparatorComponent={separator}
                    style={{ marginTop: (saleCampaignSlider?.heading || saleCampaignSlider?.subHeading) ? 20 : 0 }}
                    contentContainerStyle={styles.listContainerStyle}
                    showsHorizontalScrollIndicator={false}
                />
            }
        </View>
    )
}

export default memo(SaleCampaignSlider)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    listContainerStyle: {
        flexGrow: 1,
        paddingHorizontal: ms(15)
    },
    separator: {
        marginRight: ms(8)
    },
    imageContainer: {
        // width: (SCREEN_WIDTH - 30) * 0.3,
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        // height: '100%'
    },

})
