import COLORS from "@/app/colors";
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

export const Card = ({ title, body }: { title: string; body?: string }) => {
	return (
		<View style={styles.cardStyle}>
			<Text style={styles.cardTitle}>{title}</Text>

			{body && <Text style={styles.cardBody}>{body}</Text>}
		</View>
	);
};

const styles = StyleSheet.create({
	cardStyle: {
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
	cardTitle: {
		fontFamily: "Inter_700Bold",
		fontSize: 16,
		color: COLORS.TextPrimary,
		marginBottom: 16,
	},
	cardBody: {
		fontFamily: "SF Pro", //haven't check if this is imported yet
		fontWeight: "400",
		fontSize: 16,
		color: COLORS.TextSecondary,
	},
});
