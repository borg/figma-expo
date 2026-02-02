import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	withRepeat,
	withSequence,
	Easing,
	interpolate,
	runOnJS,
} from "react-native-reanimated";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const PHRASES = [
	"loves music & art",
	"values alone time",
	"dealing with family stuff",
	"a night owl",
	"enjoys deep friendships",
	"likes to be silly",
	"creative thinker",
	"emotionally aware",
];

const LOADING_DURATION = 8000; // 8 seconds total load time
const PHRASE_INTERVAL = 1500; // Time between phrase changes

export default function LoadingScreen() {
	const router = useRouter();
	const [activeIndex, setActiveIndex] = useState(0);

	// Animation values
	const progress = useSharedValue(0);
	const scrollY = useSharedValue(0);

	useEffect(() => {
		// Animate progress bar
		progress.value = withTiming(1, {
			duration: LOADING_DURATION,
			easing: Easing.linear,
		});

		// Animate phrases scrolling up
		const animateScroll = () => {
			scrollY.value = withRepeat(
				withSequence(
					...PHRASES.map((_, index) =>
						withTiming(index, {
							duration: PHRASE_INTERVAL,
							easing: Easing.inOut(Easing.ease),
						}),
					),
				),
				-1, // Infinite repeat
				false,
			);
		};

		animateScroll();

		// Update active index for styling
		const interval = setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % PHRASES.length);
		}, PHRASE_INTERVAL);

		// Navigate after loading completes
		const timer = setTimeout(() => {
			router.push("/interstitial");
		}, LOADING_DURATION);

		return () => {
			clearTimeout(timer);
			clearInterval(interval);
		};
	}, []);

	const progressStyle = useAnimatedStyle(() => ({
		width: `${progress.value * 100}%`,
	}));

	return (
		<View style={styles.container}>
			{/* Progress Bar */}
			<View style={styles.progressContainer}>
				<Animated.View style={[styles.progressBar, progressStyle]} />
			</View>

			{/* Title */}
			<View style={styles.titleContainer}>
				<Text style={styles.title}>
					Just a moment while{"\n"}we find your match...
				</Text>
			</View>

			{/* Animated Phrases */}
			<View style={styles.phrasesContainer}>
				{PHRASES.map((phrase, index) => {
					const isActive = index === activeIndex;
					const distance = Math.abs(index - activeIndex);
					// Handle wrap-around distance
					const wrapDistance = Math.min(distance, PHRASES.length - distance);
					const opacity = Math.max(0.15, 1 - wrapDistance * 0.25);
					const scale = isActive ? 1 : Math.max(0.9, 1 - wrapDistance * 0.05);

					return (
						<AnimatedPhrasePill
							key={index}
							phrase={phrase}
							isActive={isActive}
							opacity={opacity}
							scale={scale}
							index={index}
							activeIndex={activeIndex}
							totalPhrases={PHRASES.length}
						/>
					);
				})}
			</View>
		</View>
	);
}

interface PhrasePillProps {
	phrase: string;
	isActive: boolean;
	opacity: number;
	scale: number;
	index: number;
	activeIndex: number;
	totalPhrases: number;
}

function AnimatedPhrasePill({
	phrase,
	isActive,
	opacity,
	scale,
	index,
	activeIndex,
	totalPhrases,
}: PhrasePillProps) {
	const animatedOpacity = useSharedValue(opacity);
	const animatedScale = useSharedValue(scale);
	const translateY = useSharedValue(0);

	useEffect(() => {
		animatedOpacity.value = withTiming(opacity, { duration: 400 });
		animatedScale.value = withTiming(scale, { duration: 400 });

		// Calculate relative position from active
		let relativePos = index - activeIndex;
		if (relativePos > totalPhrases / 2) relativePos -= totalPhrases;
		if (relativePos < -totalPhrases / 2) relativePos += totalPhrases;

		translateY.value = withTiming(relativePos * 60, { duration: 400 });
	}, [activeIndex, opacity, scale]);

	const animatedStyle = useAnimatedStyle(() => ({
		opacity: animatedOpacity.value,
		transform: [
			{ scale: animatedScale.value },
			{ translateY: translateY.value },
		],
	}));

	return (
		<Animated.View
			style={[
				styles.phrasePill,
				isActive && styles.phrasePillActive,
				animatedStyle,
				{ position: "absolute" },
			]}
		>
			<Text style={[styles.phraseText, isActive && styles.phraseTextActive]}>
				{phrase}
			</Text>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F5F5F0",
		paddingHorizontal: 24,
		paddingTop: 80,
	},
	progressContainer: {
		height: 4,
		backgroundColor: "#E5E5E0",
		borderRadius: 2,
		marginBottom: 32,
		overflow: "hidden",
	},
	progressBar: {
		height: "100%",
		backgroundColor: "#1A1A1A",
		borderRadius: 2,
	},
	titleContainer: {
		marginBottom: 60,
	},
	title: {
		fontFamily: "Inter_700Bold",
		fontSize: 28,
		color: "#1A1A1A",
		lineHeight: 36,
	},
	phrasesContainer: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		position: "relative",
	},
	phrasePill: {
		paddingHorizontal: 24,
		paddingVertical: 14,
		borderRadius: 30,
		backgroundColor: "transparent",
	},
	phrasePillActive: {
		backgroundColor: "#FFFFFF",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 3,
	},
	phraseText: {
		fontFamily: "System",
		fontWeight: "400",
		fontSize: 16,
		color: "#CCCCCC",
		textAlign: "center",
	},
	phraseTextActive: {
		color: "#1A1A1A",
		fontWeight: "500",
	},
});
