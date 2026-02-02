import {
	View,
	Image,
	Text,
	ImageSourcePropType,
	StyleSheet,
	Dimensions,
} from "react-native";

// Pre-require all icons (Metro bundler doesn't support dynamic requires)
const ICONS: Record<string, ImageSourcePropType> = {
	"General Purpose Icons.png": require("@/assets/icons/General Purpose Icons.png"),
	"General Purpose Icons-1.png": require("@/assets/icons/General Purpose Icons-1.png"),
	"General Purpose Icons-3.png": require("@/assets/icons/General Purpose Icons-3.png"),
	"General Purpose Icons-7.png": require("@/assets/icons/General Purpose Icons-7.png"),
};

export const WeBoth = () => {
	const data = [
		{
			text: "Are night owls",
			icon: "General Purpose Icons.png",
		},

		{
			text: "Value being in nature",
			icon: "General Purpose Icons-1.png",
		},
		{
			text: "Find comfort in music",
			icon: "General Purpose Icons-7.png",
		},
		{
			text: "Know what it feels like when family life is complicated",
			icon: "General Purpose Icons-3.png",
		},
	];

	return (
		<View style={styles.weBothCard}>
			<Text style={styles.weBothTitle}>We both...</Text>
			{data.map((item, index) => (
				<View
					key={index}
					style={{
						flexDirection: "row",
						alignItems: "center",
						marginBottom: 16,
						gap: 12,
					}}
				>
					<Image
						source={ICONS[item.icon]}
						style={{ width: 20, height: 20 }}
						resizeMode="contain"
					/>
					<Text
						style={{
							fontFamily: "System",
							fontWeight: "400",
							fontSize: 16,
							color: "#1A1A1A",
						}}
					>
						{item.text}
					</Text>
				</View>
			))}
		</View>
	);
};

const styles = StyleSheet.create({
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
});
