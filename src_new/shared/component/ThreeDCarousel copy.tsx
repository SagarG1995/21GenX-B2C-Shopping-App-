// ThreeDCarousel.tsx
// React Native port of the web ThreeDCarousel component
// Dependencies: npm install @expo/vector-icons  (or use react-native-vector-icons)

import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  PanResponder,
  Dimensions,
  Linking,
  Image,
} from "react-native";
import { colors } from "../constants/colors";
import { ms } from "../constants/scale";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.5, 360);
const CARD_HEIGHT = 280;
const SWIPE_THRESHOLD = 50;

export interface ThreeDCarouselItem {
  id: number;
  title: string;
  brand: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

interface ThreeDCarouselProps {
  items?: ThreeDCarouselItem[];
  autoRotate?: boolean;
  rotateInterval?: number;
  title?: string;
  subtitle?: string;
  tagline?: string;
}

const defaultItems: ThreeDCarouselItem[] = [
  {
    id: 1,
    title: "Active Wear Innovation",
    brand: "Nike",
    description:
      "Integrating flexible sensors into performance gear to monitor muscle fatigue and heart rate in real-time.",
    tags: ["Sports", "Health", "IoT"],
    imageUrl:
      "https://images.unsplash.com/photo-1515243061678-14fc18b93935?q=80&w=800&auto=format&fit=crop",
    link: "https://nike.com",
  },
  {
    id: 2,
    title: "Smart Ergonomics",
    brand: "Herman Miller",
    description:
      "Pressure-sensitive fabrics in office chairs that analyze posture and suggest adjustments for optimal health.",
    tags: ["Office", "Health", "Furniture"],
    imageUrl:
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop",
    link: "https://hermanmiller.com",
  },
  {
    id: 3,
    title: "Automotive Comfort",
    brand: "Tesla",
    description:
      "Intelligent car seats that adapt to passenger position and monitor vital signs for enhanced safety.",
    tags: ["Auto", "Safety", "Smart"],
    imageUrl:
      "https://images.unsplash.com/photo-1561580125-028ce3bfcb25?q=80&w=800&auto=format&fit=crop",
    link: "https://tesla.com",
  },
  {
    id: 4,
    title: "Automotive Comfort",
    brand: "Tesla",
    description:
      "Intelligent car seats that adapt to passenger position and monitor vital signs for enhanced safety.",
    tags: ["Auto", "Safety", "Smart"],
    imageUrl:
      "https://images.unsplash.com/photo-1561580125-028ce3bfcb25?q=80&w=800&auto=format&fit=crop",
    link: "https://tesla.com",
  },
];

const ThreeDCarousel: React.FC<ThreeDCarouselProps> = ({
  items = defaultItems,
  autoRotate = true,
  rotateInterval = 4000,
  title = "From Textile to Intelligence",
  subtitle = "Customer Cases",
  tagline = "Explore how our textile sensor technology is revolutionizing multiple industries.",
}) => {
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Animated values for each card
  const animatedValues = useRef(items.map(() => new Animated.Value(0))).current;

  // Pan responder for swipe gestures
  const panX = useRef(new Animated.Value(0)).current;
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
      onPanResponderGrant: () => {
        setIsHovering(true);
      },
      onPanResponderMove: Animated.event([null, { dx: panX }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gestureState) => {
        setIsHovering(false);
        if (gestureState.dx < -SWIPE_THRESHOLD) {
          setActive((prev) => (prev + 1) % items.length);
        } else if (gestureState.dx > SWIPE_THRESHOLD) {
          setActive((prev) => (prev - 1 + items.length) % items.length);
        }
        Animated.spring(panX, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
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

  const getCardStyle = (index: number) => {
    const diff = index - active;
    const normalizedDiff =
      ((diff + items.length + Math.floor(items.length / 2)) % items.length) -
      Math.floor(items.length / 2);

    if (normalizedDiff === 0) {
      // Active card
      return {
        transform: [{ scale: 1 }, { translateX: 0 }],
        opacity: 1,
        zIndex: 20,
      };
    } else if (normalizedDiff === 1) {
      // Next card
      return {
        transform: [{ scale: 0.92 }, { translateX: CARD_WIDTH * 0.4 }],
        opacity: 0.6,
        zIndex: 10,
      };
    } else if (normalizedDiff === -1) {
      // Prev card
      return {
        transform: [{ scale: 0.92 }, { translateX: -CARD_WIDTH * 0.4 }],
        opacity: 0.6,
        zIndex: 10,
      };
    } else {
      return {
        transform: [{ scale: 0.85 }, { translateX: 0 }],
        opacity: 0,
        zIndex: 0,
      };
    }
  };

  const goNext = () => setActive((prev) => (prev + 1) % items.length);
  const goPrev = () =>
    setActive((prev) => (prev - 1 + items.length) % items.length);

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Carousel area */}
      <View style={styles.carouselContainer} {...panResponder.panHandlers}>
        <View style={styles.carouselInner}>
          {items.map((item, index) => {
            const cardStyle = getCardStyle(index);
            return (
              <Animated.View
                key={item.id}
                style={[
                  styles.cardWrapper,
                  {
                    opacity: cardStyle.opacity,
                    zIndex: cardStyle.zIndex,
                    transform: cardStyle.transform,
                  },
                ]}
                pointerEvents={index === active ? "auto" : "none"}
              >
                <CarouselCard item={item} />
              </Animated.View>
            );
          })}
        </View>

        {/* Left / Right buttons */}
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


    </View>
  );
};

interface CarouselCardProps {
  item: ThreeDCarouselItem;
}

const CarouselCard: React.FC<CarouselCardProps> = ({ item }) => {

  return (
    <View style={styles.card}>
      {/* Image header */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: "transparent",
    alignItems: "center",
    marginTop: ms(20),
    width: "100%",
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.grey1,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 12,
  },
  carouselContainer: {
    width: "100%",
    height: CARD_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    backgroundColor: 'red'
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
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.grey1,
  },
  imageContainer: {
    height: 220,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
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
  navBtnLeft: {
    left: 12,
  },
  navBtnRight: {
    right: 12,
  },
  navBtnText: {
    fontSize: 24,
    color: colors.grey2,
    fontWeight: "400",
    lineHeight: 28,
  },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.grey1,
  },
  dotActive: {
    width: 20,
    backgroundColor: colors.grey4,
  },
});

export default ThreeDCarousel;
