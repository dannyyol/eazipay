// Import necessary dependencies for animations, UI components, and Lottie animations
import LottieView from 'lottie-react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';

interface CarouselItem {
    title: string;
    text: string;
    imageUrl: any;
    imageUrl2?: any;
    backgroundColor: string;
}

interface WelcomeScreenProps {}

const WelcomeScreen: React.FC<WelcomeScreenProps> = () => {
    const [currentPage, setCurrentPage] = useState<number>(0);

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
        
    const animatedValues = useRef(
        Array.from({ length: 3 }, () => ({
            opacity: new Animated.Value(0)
        }))
    ).current;

    const carouselData: CarouselItem[] = [
        { title: 'Pay Your Bills With Ease', text: 'Pay Electricity bills, Tv Subscriptions, Internet, Educational bills etc. with just a single tap.', imageUrl: require('../assets/images/carousels/pay-bills.png'), imageUrl2: require('../assets/images/carousels/pulse.json'), backgroundColor: '#F4EBD2' },
        { title: 'Buy airtime for yourself and data', text: 'At ezipay.ng, you buy Data subscription and Airtime at cheaper rate. We have the best rate', imageUrl: require('../assets/images/carousels/world.json'), backgroundColor: '#D6E7E1' },
        { title: 'Book Flight', text: 'Instant book flight and get travel insurance', imageUrl: require('../assets/images/carousels/airtime.png'), imageUrl2: require('../assets/images/carousels/flight.json'), backgroundColor: '#D0C7DB' },
    ];

    const animateToNextPage = useCallback(() => {
        const currentIndex = currentPage;
        const nextIndex = (currentPage + 1) % carouselData.length;
        
        Animated.timing(animatedValues[currentIndex].opacity, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
        }).start(() => {
            setCurrentPage(nextIndex);
            
            Animated.parallel([
                Animated.timing(animatedValues[nextIndex].opacity, {
                    toValue: 1,
                    duration: 1000,
                    delay: 500,
                    useNativeDriver: true,
                })
            ]).start();
        });
    }, [currentPage, animatedValues, carouselData.length]);

    const startCarousel = useCallback(() => {
        intervalRef.current = setInterval(animateToNextPage, 5800); // Change slide every 5.8 seconds
    }, [animateToNextPage]);

    const stopCarousel = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(animatedValues[0].opacity, {
                toValue: 1,
                duration: 1000,
                delay: 500, 
                useNativeDriver: true,
            })
        ]).start(() => {
            startCarousel();
        });
        
        return () => {
            stopCarousel();
        };
    }, [startCarousel, stopCarousel, animatedValues]);

    useEffect(() => {
        return () => {
            stopCarousel();
        };
    }, [stopCarousel]);

    const handleLoginPress = () => {
        console.log('Navigate to Login');
    };

    const handleRegisterPress = () => {
        console.log('Navigate to Register');
    };

    return (
        // Main container with flex layout
        <Animated.View style={{ flex: 1}}>
            <SafeAreaView className="flex-1">
                {/* Carousel container */}
                <View className="flex-1 justify-center items-center w-full">
                    {carouselData.map((item, index) => (
                        <View 
                            key={index} 
                            className="absolute w-[90%] h-[92%] rounded-3xl p-[5%] justify-between"
                            style={[
                                { 
                                    opacity: currentPage === index ? 1 : 0, 
                                    backgroundColor: item.backgroundColor,
                                    zIndex: currentPage === index ? 1 : 0,
                                    top: '5%'
                                }
                            ]}
                        >
                            {/* Text content section */}
                            <View className="flex-1 justify-center">
                                <Text 
                                    className="text-2xl font-switzer-medium text-gray-900 mb-5"
                                >
                                    {item.title}
                                </Text>
                                <Text 
                                    className="text-15 font-switzer-light leading-7 text-gray-600"
                                >
                                    {item.text}
                                </Text>
                            </View>
                            {/* Image/animation section with fade animation */}
                            <Animated.View 
                                className="items-center justify-center"
                                style={[
                                    { opacity: animatedValues[index].opacity }
                                ]}
                            >
                                {index === 1 ? (
                                    <LottieView 
                                        style={styles.lottieImage}
                                        source={item.imageUrl} 
                                        autoPlay 
                                        loop 
                                    />
                                ) : (
                                    <>
                                        <Image 
                                            source={item.imageUrl} 
                                            className="w-[75%] h-[75%]" 
                                            style={{ resizeMode: 'contain' }}
                                        />
                                    </>
                                )}
                            </Animated.View>
                        </View>
                    ))}
                </View>
                {/* Bottom section with pagination dots and action buttons */}
                <View className="w-full items-center pb-5">
                    <View className="flex-row justify-center items-center mb-5">
                        {carouselData.map((_, index) => (
                            <View 
                                key={index} 
                                className="w-[10px] h-[10px] rounded-full bg-[#AA7BD4] mx-[5px]"
                                style={[
                                    { opacity: index === currentPage ? 1 : 0.5 }
                                ]} 
                            />
                        ))}
                    </View>

                    <View className="w-[90%] h-[130px] justify-between">
                        <AppButton
                            title="Login To Account"
                            onPress={handleLoginPress}
                            variant="primary"
                            className="h-100"
                        />
                        <AppButton
                            title="Join ezipay.ng"
                            onPress={handleRegisterPress}
                            variant="secondary"
                            className="h-100"
                        />
                    </View>
                </View>
            </SafeAreaView>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    lottieImage: {
        width: '100%',
        height: '75%',
        resizeMode: 'contain',
    },
});

export default WelcomeScreen;
