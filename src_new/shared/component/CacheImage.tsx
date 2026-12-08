
import React, { FC, useEffect, useRef, useState } from 'react';
import { ImageStyle, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../constants/colors';
import FastImage from '@d11/react-native-fast-image';
import { SkeletonPlaceholder } from '../utils/skeletonCreator';

interface CachedImageProps {
    uri: string;
    style?: ImageStyle | StyleProp<ViewStyle>;
    resizeMode?: keyof typeof FastImage.resizeMode;
    fallbackComponent?: React.ReactNode;
    showSkeleton?: boolean
}

// Module-scoped: once a uri has successfully loaded anywhere in the app,
// never show a skeleton for it again. Survives FlatList remounts/recycling
// and sidesteps the onLoad-event-lost race entirely for repeat views.
const loadedUris = new Set<string>();

// Safety net: if native onLoad/onError never reaches JS (dropped bridge
// event), don't leave the skeleton stuck forever.
const LOAD_TIMEOUT_MS = 1000;

const CachedImage: FC<CachedImageProps> = ({
    uri,
    style,
    resizeMode = 'cover',
    fallbackComponent,
    showSkeleton = false,
    ...rest
}) => {
    const [loading, setLoading] = useState(() => !!uri && !loadedUris.has(uri));

    const trackedUriRef = useRef(uri);
    if (trackedUriRef.current !== uri) {
        trackedUriRef.current = uri;
        const shouldShowSkeleton = !!uri && !loadedUris.has(uri);
        if (loading !== shouldShowSkeleton) {
            setLoading(shouldShowSkeleton);
        }
    }

    useEffect(() => {
        if (!loading) return;
        const timer = setTimeout(() => {
            setLoading(false); // give up waiting on the load event, unhide content
        }, LOAD_TIMEOUT_MS);
        return () => clearTimeout(timer);
    }, [loading, uri]);

    const markLoaded = () => {
        if (uri) loadedUris.add(uri);
        setLoading(false);
    };

    if (!uri || typeof uri !== 'string') { return fallbackComponent || null; }

    return (
        <View style={[style, styles.container]}>
            {
                (showSkeleton && loading) && (
                    <SkeletonPlaceholder
                        style={[styles.loader]}
                    />
                )
            }
            <FastImage
                key={uri}
                {...rest}
                source={{
                    uri,
                    cache: FastImage.cacheControl.immutable,
                    priority: FastImage.priority.normal,
                }}
                style={StyleSheet.absoluteFillObject}
                resizeMode={FastImage.resizeMode[resizeMode]}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={markLoaded}
                onLoad={markLoaded}
                onError={() => setLoading(false)}
            />
        </View>
    );
};

export default React.memo(CachedImage);

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    loader: {
        height: '100%',
        width: '100%',
        ...StyleSheet.absoluteFillObject,
        zIndex: 2,
        backgroundColor: colors.grey1
    }
})