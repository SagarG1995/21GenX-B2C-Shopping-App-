// ThreeDCarousel.tsx

import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
} from "react-native";
import { colors } from "../constants/colors";
import { ms, nf } from "../constants/scale";
import { fonts } from "../constants/fonts";
import CacheImage from "./CacheImage";
import { useNavigation } from "@react-navigation/native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.5, 360);
const CARD_HEIGHT = 280;
const SWIPE_THRESHOLD = 50;
const ANIMATION_DURATION = 350;

interface ThreeDCarouselProps {
  items?: any[];
  autoRotate?: boolean;
  rotateInterval?: number;
  title?: string;
  subtitle?: string;
}

const getTargetValues = (normalizedDiff: number) => {
  if (normalizedDiff === 0) {
    return { translateX: 0, scale: 1, opacity: 1, zIndex: 20 };
  } else if (normalizedDiff === 1) {
    return { translateX: CARD_WIDTH * 0.4, scale: 0.92, opacity: 0.6, zIndex: 10 };
  } else if (normalizedDiff === -1) {
    return { translateX: -CARD_WIDTH * 0.4, scale: 0.92, opacity: 0.6, zIndex: 10 };
  } else {
    return { translateX: 0, scale: 0.85, opacity: 0, zIndex: 0 };
  }
};

const getNormalizedDiff = (index: number, active: number, total: number) => {
  const diff = index - active;
  return (
    ((diff + total + Math.floor(total / 2)) % total) - Math.floor(total / 2)
  );
};

// ─── Public wrapper — guards against empty/undefined items ───────────────────
const ThreeDCarousel: React.FC<ThreeDCarouselProps> = (props) => {
  if (!props.items || props.items.length === 0) return null;
  return <ThreeDCarouselInner {...props} items={props.items} />;
};

// ─── Inner component — items is guaranteed non-empty here ────────────────────
interface InnerProps extends ThreeDCarouselProps {
  items: any[]; // non-optional, assured by wrapper
}

const ThreeDCarouselInner: React.FC<InnerProps> = ({
  items,
  autoRotate = true,
  rotateInterval = 4000,
  title = "From Textile to Intelligence",
  subtitle = "Customer Cases",
}) => {
  const navigation = useNavigation<any>()
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Animated values — safe because items.length > 0 is guaranteed
  const anims = useRef(
    items.map((_, i) => {
      const init = getTargetValues(getNormalizedDiff(i, 0, items.length));
      return {
        translateX: new Animated.Value(init.translateX),
        scale: new Animated.Value(init.scale),
        opacity: new Animated.Value(init.opacity),
      };
    })
  ).current;

  const [zIndices, setZIndices] = useState<number[]>(
    items.map((_, i) =>
      getTargetValues(getNormalizedDiff(i, 0, items.length)).zIndex
    )
  );

  // Animate all cards whenever active changes
  useEffect(() => {
    const newZIndices: number[] = [];

    const animations = items.map((_, i) => {
      const normalizedDiff = getNormalizedDiff(i, active, items.length);
      const target = getTargetValues(normalizedDiff);
      newZIndices[i] = target.zIndex;

      return Animated.parallel([
        Animated.timing(anims[i].translateX, {
          toValue: target.translateX,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(anims[i].scale, {
          toValue: target.scale,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(anims[i].opacity, {
          toValue: target.opacity,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }),
      ]);
    });

    setZIndices(newZIndices);
    Animated.parallel(animations).start();
  }, [active, anims, items]);

  // Swipe gesture
  const panX = useRef(new Animated.Value(0)).current;
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
      onPanResponderGrant: () => setIsHovering(true),
      onPanResponderMove: Animated.event([null, { dx: panX }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, g) => {
        setIsHovering(false);
        if (g.dx < -SWIPE_THRESHOLD) {
          setActive((prev) => (prev + 1) % items.length);
        } else if (g.dx > SWIPE_THRESHOLD) {
          setActive((prev) => (prev - 1 + items.length) % items.length);
        }
        Animated.spring(panX, { toValue: 0, useNativeDriver: false }).start();
      },
    })
  ).current;

  // Auto-rotate
  useEffect(() => {
    if (!autoRotate || isHovering) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, rotateInterval);
    return () => clearInterval(interval);
  }, [autoRotate, rotateInterval, isHovering, items.length]);

  const goNext = () => setActive((prev) => (prev + 1) % items.length);
  const goPrev = () => setActive((prev) => (prev - 1 + items.length) % items.length);

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Carousel */}
      <View style={styles.carouselContainer} {...panResponder.panHandlers}>
        <View style={styles.carouselInner}>
          {items.map((item, index) => (
            <Animated.View
              key={item._id}
              pointerEvents={index === active ? "auto" : "none"}
              style={[
                styles.cardWrapper,
                {
                  zIndex: zIndices[index],
                  opacity: anims[index].opacity,
                  transform: [
                    { translateX: anims[index].translateX },
                    { scale: anims[index].scale },
                  ],
                },
              ]}
            >
              <CarouselCard item={item} />
            </Animated.View>
          ))}
        </View>

        {/* Nav buttons */}
        <TouchableOpacity
          style={[styles.navBtn, styles.navBtnLeft]}
          onPress={goPrev}
          activeOpacity={0.8}
        >
          <Text style={styles.navBtnText}>‹</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, styles.navBtnRight]}
          onPress={goNext}
          activeOpacity={0.8}
        >
          <Text style={styles.navBtnText}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Active card info */}
      <TouchableOpacity style={{ width: '100%' }} onPress={() => navigation.push('productdetails', { product_id: items[active]?._id })}>
        <Text style={[styles.brand]}>
          {items[active]?.brand?.brand_name}
        </Text>
        <Text style={styles.product} numberOfLines={2}>
          {items[active]?.item_name}
        </Text>
        <Text style={styles.price}>
          ₹{items[active]?.inventory?.list_price}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// ─── Card ────────────────────────────────────────────────────────────────────
interface CarouselCardProps {
  item: any;
}

const CarouselCard: React.FC<CarouselCardProps> = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.imageContainer}>
      <CacheImage
        uri={item?.product_images?.main_img}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  </View>
);

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  section: {
    alignItems: "center",
    marginTop: ms(20),
    width: "100%",
  },
  header: {},
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: nf(12),
    color: colors.black,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    fontSize: nf(26),
    fontFamily: fonts.bold,
    color: colors.black,
    textAlign: "center",
    textTransform: 'uppercase',
  },
  carouselContainer: {
    width: "100%",
    height: CARD_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },
  carouselInner: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  cardWrapper: {
    position: "absolute",
    width: CARD_WIDTH,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: [
      {
        offsetX: 1,
        offsetY: 1,
        blurRadius: 10,
        spreadDistance: -3,
        color: colors.grey1,
      },
    ]
  },
  imageContainer: {
    height: 220,
    backgroundColor: colors.black,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  navBtn: {
    position: "absolute",
    top: "50%",
    marginTop: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.transparentWhite,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    zIndex: 30,
  },
  navBtnLeft: { left: 12 },
  navBtnRight: { right: 12 },
  navBtnText: {
    fontSize: 24,
    color: colors.grey2,
    fontWeight: "400",
    lineHeight: 28,
  },
  brand: {
    fontFamily: fonts.bold,
    fontSize: nf(13),
    color: colors.black,
    textAlign: "center",
    marginTop: ms(8),
  },
  product: {
    fontFamily: fonts.regular,
    fontSize: nf(12),
    color: colors.blue1,
    textAlign: "center",
    marginTop: 4,
    width: '90%'
  },
  price: {
    fontFamily: fonts.semiBold,
    fontSize: nf(13),
    color: colors.black,
    textAlign: "center",
    marginTop: 4,
  },
});

export default ThreeDCarousel;
