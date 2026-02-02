import { useEffect } from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	withDelay,
	Easing,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function InterstitialScreen() {
	const router = useRouter();

	// Animation values
	const titleOpacity = useSharedValue(0);
	const titleTranslateY = useSharedValue(-20);
	const subtitleOpacity = useSharedValue(0);
	const illustrationOpacity = useSharedValue(0);
	const illustrationTranslateY = useSharedValue(50);

	const navigateToProfile = () => {
		router.replace("/profile");
	};

	useEffect(() => {
		// Title fades in and slides down
		titleOpacity.value = withTiming(1, {
			duration: 600,
			easing: Easing.out(Easing.ease),
		});
		titleTranslateY.value = withTiming(0, {
			duration: 600,
			easing: Easing.out(Easing.ease),
		});

		// Subtitle fades in with delay
		subtitleOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));

		// Illustration slides up from bottom
		illustrationOpacity.value = withDelay(
			500,
			withTiming(1, { duration: 700 }),
		);
		illustrationTranslateY.value = withDelay(
			500,
			withTiming(0, { duration: 700, easing: Easing.out(Easing.ease) }),
		);

		// Navigate to profile after animation
		const timer = setTimeout(() => {
			navigateToProfile();
		}, 3500);

		return () => clearTimeout(timer);
	}, []);

	const titleStyle = useAnimatedStyle(() => ({
		opacity: titleOpacity.value,
		transform: [{ translateY: titleTranslateY.value }],
	}));

	const subtitleStyle = useAnimatedStyle(() => ({
		opacity: subtitleOpacity.value,
	}));

	const illustrationStyle = useAnimatedStyle(() => ({
		opacity: illustrationOpacity.value,
		transform: [{ translateY: illustrationTranslateY.value }],
	}));

	return (
		<View style={styles.container}>
			{/* Text Content */}
			<View style={styles.textContainer}>
				<Animated.Text style={[styles.title, titleStyle]}>
					Meet Sam
				</Animated.Text>
				<Animated.Text style={[styles.subtitle, subtitleStyle]}>
					We think you'll really click.
				</Animated.Text>
			</View>

			{/* Illustration at bottom */}
			<Animated.View style={[styles.illustrationContainer, illustrationStyle]}>
				<Image
					source={require("@/assets/Illustrations.png")}
					style={styles.illustration}
					resizeMode="contain"
				/>
			</Animated.View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F5F5F0",
	},
	textContainer: {
		paddingTop: 120,
		alignItems: "center",
	},
	title: {
		fontFamily: "Inter_700Bold",
		fontSize: 40,
		color: "#1A1A1A",
		marginBottom: 12,
		textAlign: "center",
	},
	subtitle: {
		fontFamily: "System",
		fontWeight: "400",
		fontSize: 18,
		color: "#666666",
		textAlign: "center",
	},
	illustrationContainer: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		alignItems: "center",
	},
	illustration: {
		width: SCREEN_WIDTH * 1.2,
		height: SCREEN_HEIGHT * 0.55,
	},
});
