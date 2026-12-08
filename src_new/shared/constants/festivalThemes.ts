
export const FESTIVAL_THEMES = {
    normal: {
        gradient: ['#FFFFFF', '#FFF5F0'],
        sparkle: false,
        lottie: null,
    },
    diwali: { // tomar screenshot er ta
        gradient: ['#FF8C4B', '#FF6A2D', '#FF3E6C'],
        sparkle: true,
        sparkleCount: 15,
        lottie: require('../lottie/diwali_sparkle.json'), // ekta choto lottie
        sliderBorder: '#FFD27A'
    },
    durga_puja: {
        gradient: ['#C41E0A', '#FFF4E0'],
        sparkle: true,
        sparkleCount: 10,
        lottie: null,
    }
} as const

export type FestivalType = keyof typeof FESTIVAL_THEMES;