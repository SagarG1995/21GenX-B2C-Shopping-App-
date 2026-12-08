import React, { useEffect, useMemo } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');

type Kind = 'dot' | 'leaf' | 'oval';

type Flake = {
    progress: Animated.Value;
    kind: Kind;
    w: number;
    h: number;
    box: number;
    opacity: number;
    duration: number;
    phase: number;
    startX: number;
    sway: number;
    soft: boolean;
    baseAngle: number;
    spin: number;
};

const pickKind = (): Kind => {
    const r = Math.random();
    if (r < 0.6) return 'dot';   // 60% circles
    if (r < 0.82) return 'leaf'; // 22% leaves
    return 'oval';               // 18% ovals
};

export default function Snowfall({ count = 70 }: { count?: number }) {
    const flakes = useMemo<Flake[]>(
        () =>
            Array.from({ length: count }, () => {
                const depth = Math.random();
                const kind = pickKind();
                const base = 2 + depth * depth * 7;

                let w = base;
                let h = base;
                if (kind === 'leaf') {
                    h = 2.5 + depth * 3.5; // small: 2.5 to 6
                    w = h * 2;
                } else if (kind === 'oval') {
                    h = base;
                    w = base * 1.6;
                }

                const soft = kind === 'dot' && base > 5;
                const box =
                    kind === 'leaf'
                        ? w * 2.3 // room for the blur layers
                        : Math.max(w, h) * (soft ? 2.6 : 1.6);

                return {
                    progress: new Animated.Value(0),
                    kind,
                    w,
                    h,
                    box,
                    opacity: 0.35 + depth * 0.55,
                    duration: 16000 - depth * 8000 + Math.random() * 3000,
                    phase: 0.01 + Math.random() * 0.97,
                    startX: Math.random() * W,
                    sway: 12 + Math.random() * 28,
                    soft,
                    baseAngle: Math.random() * 360,
                    spin: (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3)),
                };
            }),
        [count],
    );

    useEffect(() => {
        const loops = flakes.map((f) => {
            const loop = Animated.loop(
                Animated.timing(f.progress, {
                    toValue: 1,
                    duration: f.duration,
                    easing: Easing.linear,
                    useNativeDriver: true,
                }),
                { iterations: -1 },
            );
            loop.start();
            return loop;
        });

        return () => loops.forEach((l) => l.stop());
    }, [flakes]);

    return (
        <View style={styles.container} pointerEvents="none">
            {flakes.map((f, i) => {
                const top = -f.box;
                const bottom = H + f.box;
                const yStart = top + f.phase * (bottom - top);
                const split = 1 - f.phase;

                const translateY = f.progress.interpolate({
                    inputRange: [0, split, split + 0.001, 1],
                    outputRange: [yStart, bottom, top, yStart],
                });

                const translateX = f.progress.interpolate({
                    inputRange: [0, 0.25, 0.5, 0.75, 1],
                    outputRange: [
                        f.startX,
                        f.startX + f.sway,
                        f.startX - f.sway * 0.4,
                        f.startX + f.sway * 0.8,
                        f.startX,
                    ],
                });

                const transform: any[] = [{ translateX }, { translateY }];

                if (f.kind !== 'dot') {
                    transform.push({
                        rotate: f.progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [`${f.baseAngle}deg`, `${f.baseAngle + f.spin * 360}deg`],
                        }),
                    });
                }

                if (f.kind === 'leaf') {
                    transform.push({
                        scaleX: f.progress.interpolate({
                            inputRange: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
                            outputRange: [1, 0.5, 1, 0.5, 1, 0.5, 1, 0.5, 1],
                        }),
                    });
                }

                return (
                    <Animated.View
                        key={i}
                        style={[
                            styles.flake,
                            {
                                width: f.box,
                                height: f.box,
                                opacity: f.opacity,
                                transform,
                            },
                        ]}>
                        {f.kind === 'leaf' ? (
                            <>
                                {/* stacked, growing, fading copies fake the blur */}
                                <View style={[styles.shape, leafStyle(f.w, f.h, 2.0), { opacity: 0.1 }]} />
                                <View style={[styles.shape, leafStyle(f.w, f.h, 1.5), { opacity: 0.18 }]} />
                                <View style={[styles.shape, leafStyle(f.w, f.h, 1.15), { opacity: 0.3 }]} />
                                <View style={[styles.shape, leafStyle(f.w, f.h, 0.8), { opacity: 0.5 }]} />
                            </>
                        ) : (
                            <>
                                {f.soft && (
                                    <>
                                        <View style={[styles.shape, { width: f.box, height: f.box, borderRadius: f.box / 2, opacity: 0.12 }]} />
                                        <View style={[styles.shape, { width: f.w * 1.7, height: f.h * 1.7, borderRadius: f.w, opacity: 0.25 }]} />
                                    </>
                                )}
                                <View style={[styles.shape, plainStyle(f)]} />
                            </>
                        )}
                    </Animated.View>
                );
            })}
        </View>
    );
}

function leafStyle(w: number, h: number, scale: number) {
    const sh = h * scale;
    return {
        width: w * scale,
        height: sh,
        borderTopLeftRadius: sh,
        borderBottomRightRadius: sh,
        borderTopRightRadius: sh * 0.1,
        borderBottomLeftRadius: sh * 0.1,
    };
}

function plainStyle(f: Flake) {
    return f.kind === 'oval'
        ? { width: f.w, height: f.h, borderRadius: f.h / 2 }
        : { width: f.w, height: f.h, borderRadius: f.w / 2 };
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 999,
        overflow: 'hidden',
    },
    flake: {
        position: 'absolute',
        top: 0,
        left: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shape: {
        position: 'absolute',
        backgroundColor: '#fff',
    },
});