import { COLORS } from "@/constants";
import * as Clipboard from "expo-clipboard";
import { TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { CustomModal, CustomText } from "../common";

export function SSKeyModal(
	props: Subscription & { opened: boolean; onClose: () => void },
) {
	const { ss_key, username, opened, onClose } = props;

	const copyToClipboard = async () => {
		if (!ss_key) return;
		await Clipboard.setStringAsync(ss_key?.toString()).then((res) => {
			Toast.show({
				type: "success",
				text2: "Key copied to clipboard!",
			});
		});
	};

	return (
		<>
			<CustomModal visible={opened} onClose={onClose} title="Outline Key">
				<View
					style={{
						backgroundColor: COLORS.bg.primary,
						padding: 12,
						borderRadius: 8,
						marginTop: 20,
						gap: 16,
					}}
				>
					<TouchableOpacity
						activeOpacity={0.7}
						onPress={copyToClipboard}
					>
						<CustomText
							style={{
								fontSize: 14,
								color: COLORS.accent.default,
								textDecorationLine: "underline",
							}}
							selectable={false}
						>
							{ss_key}
						</CustomText>
					</TouchableOpacity>
				</View>

				<View
					style={{
						marginTop: 16,
					}}
				>
					<CustomText
						style={{
							color: COLORS.text.secondary,
							fontSize: 14,
						}}
					>
						Click the key to copy and share this key with{" "}
						<CustomText>{username}</CustomText>. They can import
						them into any Shadowsocks-compatible client{" "}
						<CustomText>
							(v2rayN, Shadowrocket, NekoBox, etc.)
						</CustomText>
						.
					</CustomText>
				</View>
			</CustomModal>
		</>
	);
}
