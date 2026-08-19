import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
	return (
		<SafeAreaView className="flex-1 justify-center items-center bg-white">
			<View className="flex-1 justify-center items-center">
				<Text className="text-3xl font-bold text-gray-900">Welcome Back</Text>
				<Text className="mt-2 text-base text-gray-500">
					Sign in to continue
				</Text>
			</View>
		</SafeAreaView>
	);
}
