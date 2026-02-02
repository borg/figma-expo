import {
	View,
	Text,
	StyleSheet,
	Image,
	ScrollView,
	Pressable,
	Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import AudioPlayer from "@/components/AudioPlayer";
import { COLORS } from "./colors";
import { WeBoth } from "@/components/WeBoth";
import { Card } from "@/components/Card";
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function ProfileScreen() {
	const router = useRouter();

	const handleClose = () => {
		router.back();
	};

	return (
		<View style={styles.container}>
			{/* Background Illustration - same position as interstitial */}
			<View style={styles.illustrationContainer}>
				<Image
					source={require("@/assets/Illustrations.png")}
					style={styles.illustration}
					resizeMode="contain"
				/>
			</View>

			<SafeAreaView style={styles.safeArea} edges={["top"]}>
				{/* Header */}
				<View style={styles.header}>
					<Pressable style={styles.headerButton} onPress={handleClose}>
						<Image
							source={require("@/assets/icons/Lefthand Actions.png")}
							style={styles.headerIcon}
							resizeMode="contain"
						/>
					</Pressable>
				</View>

				<ScrollView
					style={styles.scrollView}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}
				>
					{/* Title Section */}
					<View style={styles.titleSection}>
						<Text style={styles.title}>Meet Sam</Text>
						<Text style={styles.subtitle}>We think you'll really click.</Text>
					</View>

					{/* Profile Photo */}
					<View style={styles.profilePhotoContainer}>
						<View style={styles.profilePhotoBorder}>
							<Image
								source={require("@/assets/Profile.png")}
								style={styles.profilePhoto}
								resizeMode="cover"
							/>
						</View>
					</View>

					{/* Audio Card */}
					<View style={styles.audioCard}>
						<Text style={styles.audioTitle}>Why i became a mentor...</Text>
						<AudioPlayer />
					</View>

					<WeBoth />
					<Card title="Things we can talk about..." />
					<Card
						title="Advice to my younger self"
						body="You don’t have to look a certain way to be worthy. You already are."
					/>

					{/* Spacer for button */}
					<View style={{ height: 100 }} />
				</ScrollView>

				{/* Continue Button */}
				<View style={styles.buttonContainer}>
					<Pressable style={styles.continueButton}>
						<Text style={styles.continueButtonText}>Continue</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.IceWhite,
	},
	illustrationContainer: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		alignItems: "center",
		zIndex: 0,
	},
	illustration: {
		width: SCREEN_WIDTH * 1.2,
		height: SCREEN_HEIGHT * 0.55,
	},
	safeArea: {
		flex: 1,
		zIndex: 1,
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingVertical: 8,
	},
	headerButton: {
		width: 40,
		height: 40,
		alignItems: "center",
		justifyContent: "center",
	},
	headerIcon: {
		width: 24,
		height: 24,
	},
	closeIcon: {
		fontSize: 18,
		color: "#1A1A1A",
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		paddingHorizontal: 20,
	},
	titleSection: {
		alignItems: "center",
		marginTop: 8,
		marginBottom: 20,
	},
	title: {
		fontFamily: "Inter_700Bold",
		fontSize: 32,
		color: "#1A1A1A",
		marginBottom: 8,
	},
	subtitle: {
		fontFamily: "System",
		fontWeight: "400",
		fontSize: 16,
		color: "#666666",
	},
	profilePhotoContainer: {
		alignItems: "center",
		marginBottom: 20,
	},
	profilePhotoBorder: {
		width: 200,
		height: 200,
		//borderRadius: 70,
		//borderWidth: 4,
		padding: 0,
	},
	profilePhoto: {
		width: "100%",
		height: "100%",
		borderRadius: 66,
	},
	audioCard: {
		backgroundColor: "#FFFFFF",
		borderRadius: 20,
		padding: 20,
		marginBottom: 16,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 8,
		elevation: 2,
	},
	audioTitle: {
		fontFamily: "Inter_700Bold",
		fontSize: 16,
		color: "#1A1A1A",
		marginBottom: 16,
	},
	weBothCard: {
		backgroundColor: "#FFFFFF",
		borderRadius: 20,
		padding: 20,
		marginBottom: 16,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 8,
		elevation: 2,
	},
	weBothTitle: {
		fontFamily: "Inter_700Bold",
		fontSize: 16,
		color: "#1A1A1A",
		marginBottom: 16,
	},
	sharedItem: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 12,
	},
	sharedIcon: {
		fontSize: 20,
		marginRight: 12,
		color: "#666666",
	},
	sharedText: {
		fontFamily: "System",
		fontWeight: "400",
		fontSize: 15,
		color: "#1A1A1A",
		flex: 1,
	},
	buttonContainer: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		paddingHorizontal: 20,
		paddingBottom: 34,
		paddingTop: 16,
	},
	continueButton: {
		backgroundColor: "#F5A623",
		paddingVertical: 18,
		borderRadius: 30,
		alignItems: "center",
	},
	continueButtonText: {
		fontFamily: "Inter_700Bold",
		fontSize: 17,
		color: "#1A1A1A",
	},
});
