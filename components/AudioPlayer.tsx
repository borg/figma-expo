import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Audio } from "expo-av";
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	withRepeat,
	Easing,
} from "react-native-reanimated";

export default function AudioPlayer() {
	const [sound, setSound] = useState<Audio.Sound | null>(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [duration, setDuration] = useState(0);
	const [position, setPosition] = useState(0);

	// Animation for playing indicator
	const pulseScale = useSharedValue(1);

	useEffect(() => {
		// Setup audio mode for background playback
		const setupAudio = async () => {
			await Audio.setAudioModeAsync({
				allowsRecordingIOS: false,
				staysActiveInBackground: true,
				playsInSilentModeIOS: true,
				shouldDuckAndroid: true,
			});
		};

		setupAudio();

		// Cleanup
		return () => {
			if (sound) {
				sound.unloadAsync();
			}
		};
	}, []);

	useEffect(() => {
		if (isPlaying) {
			pulseScale.value = withRepeat(
				withTiming(1.1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
				-1,
				true,
			);
		} else {
			pulseScale.value = withTiming(1, { duration: 200 });
		}
	}, [isPlaying]);

	const pulseStyle = useAnimatedStyle(() => ({
		transform: [{ scale: pulseScale.value }],
	}));

	const loadAndPlaySound = async () => {
		try {
			if (!sound) {
				const { sound: newSound } = await Audio.Sound.createAsync(
					require("../assets/sounds/sample.mp3"), //since I'm not speaking...just checked it's playing in bg mode too...nice..and it's a soft ambient piano piece I'm playing..;-)
					{ shouldPlay: true },
					onPlaybackStatusUpdate,
				);
				setSound(newSound);
				setIsPlaying(true);
			} else {
				await sound.playAsync();
				setIsPlaying(true);
			}
		} catch (error) {
			console.log("Error loading sound:", error);
		}
	};

	const pauseSound = async () => {
		if (sound) {
			await sound.pauseAsync();
			setIsPlaying(false);
		}
	};

	const onPlaybackStatusUpdate = (status: any) => {
		if (status.isLoaded) {
			setPosition(status.positionMillis / 1000);
			setDuration(status.durationMillis ? status.durationMillis / 1000 : 0);
			setIsPlaying(status.isPlaying);

			if (status.didJustFinish) {
				setIsPlaying(false);
				setPosition(0);
			}
		}
	};

	const togglePlayback = async () => {
		if (isPlaying) {
			await pauseSound();
		} else {
			await loadAndPlaySound();
		}
	};

	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins}:${secs.toString().padStart(2, "0")}`;
	};

	// Generate waveform bars
	const waveformBars = [
		3, 6, 4, 8, 5, 10, 7, 12, 8, 6, 10, 14, 8, 6, 10, 8, 5, 7, 4, 8, 6, 10, 5,
		3, 6, 8, 4, 6,
	];

	const progress = duration > 0 ? position / duration : 0;
	const progressIndex = Math.floor(progress * waveformBars.length);

	return (
		<View style={styles.container}>
			<Pressable onPress={togglePlayback} style={styles.playButton}>
				<Animated.View style={[styles.playButtonInner, pulseStyle]}>
					<Text style={styles.playIcon}>{isPlaying ? "❚❚" : "▶"}</Text>
				</Animated.View>
			</Pressable>

			<View style={styles.waveformContainer}>
				{waveformBars.map((height, index) => (
					<View
						key={index}
						style={[
							styles.waveformBar,
							{
								height: height * 2,
								backgroundColor: index <= progressIndex ? "#E07D00" : "#E5D5C0",
							},
						]}
					/>
				))}
			</View>

			<Text style={styles.duration}>{formatTime(duration || 43)}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
	},
	playButton: {
		width: 36,
		height: 36,
	},
	playButtonInner: {
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: "#F5A623",
		alignItems: "center",
		justifyContent: "center",
	},
	playIcon: {
		fontSize: 12,
		color: "#FFFFFF",
		marginLeft: 2,
	},
	waveformContainer: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		gap: 2,
		height: 30,
	},
	waveformBar: {
		width: 3,
		borderRadius: 2,
	},
	duration: {
		fontFamily: "System",
		fontWeight: "400",
		fontSize: 14,
		color: "#666666",
		minWidth: 35,
		textAlign: "right",
	},
});
