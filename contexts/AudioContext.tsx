import React, {
	createContext,
	useContext,
	useState,
	useEffect,
	useRef,
} from "react";
import { Audio, InterruptionModeIOS, InterruptionModeAndroid } from "expo-av";

interface AudioContextType {
	isPlaying: boolean;
	currentTime: number;
	duration: number;
	playSound: () => Promise<void>;
	pauseSound: () => Promise<void>;
	togglePlayback: () => Promise<void>;
	seekTo: (position: number) => Promise<void>;
	loadSound: (uri: string) => Promise<void>;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const soundRef = useRef<Audio.Sound | null>(null);

	useEffect(() => {
		// Configure audio for background playback
		const setupAudio = async () => {
			try {
				await Audio.setAudioModeAsync({
					allowsRecordingIOS: false,
					staysActiveInBackground: true, // Enable background audio
					interruptionModeIOS: InterruptionModeIOS.DoNotMix,
					playsInSilentModeIOS: true,
					shouldDuckAndroid: true,
					interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
					playThroughEarpieceAndroid: false,
				});
			} catch (error) {
				console.error("Error setting up audio mode:", error);
			}
		};

		setupAudio();

		// Cleanup on unmount
		return () => {
			if (soundRef.current) {
				soundRef.current.unloadAsync();
			}
		};
	}, []);

	const onPlaybackStatusUpdate = (status: any) => {
		if (status.isLoaded) {
			setCurrentTime(status.positionMillis / 1000);
			setDuration(status.durationMillis ? status.durationMillis / 1000 : 0);
			setIsPlaying(status.isPlaying);

			if (status.didJustFinish) {
				setIsPlaying(false);
				setCurrentTime(0);
			}
		}
	};

	const loadSound = async (uri: string) => {
		try {
			// Unload any existing sound
			if (soundRef.current) {
				await soundRef.current.unloadAsync();
			}

			const { sound } = await Audio.Sound.createAsync(
				{ uri },
				{ shouldPlay: false },
				onPlaybackStatusUpdate,
			);

			soundRef.current = sound;
		} catch (error) {
			console.error("Error loading sound:", error);
		}
	};

	const playSound = async () => {
		try {
			if (soundRef.current) {
				await soundRef.current.playAsync();
				setIsPlaying(true);
			}
		} catch (error) {
			console.error("Error playing sound:", error);
		}
	};

	const pauseSound = async () => {
		try {
			if (soundRef.current) {
				await soundRef.current.pauseAsync();
				setIsPlaying(false);
			}
		} catch (error) {
			console.error("Error pausing sound:", error);
		}
	};

	const togglePlayback = async () => {
		if (isPlaying) {
			await pauseSound();
		} else {
			await playSound();
		}
	};

	const seekTo = async (position: number) => {
		try {
			if (soundRef.current) {
				await soundRef.current.setPositionAsync(position * 1000);
				setCurrentTime(position);
			}
		} catch (error) {
			console.error("Error seeking:", error);
		}
	};

	return (
		<AudioContext.Provider
			value={{
				isPlaying,
				currentTime,
				duration,
				playSound,
				pauseSound,
				togglePlayback,
				seekTo,
				loadSound,
			}}
		>
			{children}
		</AudioContext.Provider>
	);
}

export function useAudio() {
	const context = useContext(AudioContext);
	if (context === undefined) {
		throw new Error("useAudio must be used within an AudioProvider");
	}
	return context;
}
