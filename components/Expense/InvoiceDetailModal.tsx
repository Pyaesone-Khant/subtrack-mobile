import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { Modal, useWindowDimensions, View } from "react-native";
import { WebView } from "react-native-webview";
import { CustomText, IconButton } from "../common";

export function InvoiceDetailModal(props: Expense) {
	const [opened, setOpened] = useState<boolean>(false);
	const { height } = useWindowDimensions();

	const { invoice_url } = props;

	const onClose = () => setOpened(false);

	return (
		<>
			<IconButton
				onPress={() => setOpened(true)}
				backgroundColor={"transparent"}
			>
				<AntDesign name="eye" size={18} />
			</IconButton>
			<Modal visible={opened} transparent animationType="fade">
				<View
					style={{
						flex: 1,
						backgroundColor: COLORS.bg.modalOverlay,
						justifyContent: "center",
						padding: 8,
					}}
				>
					<View
						style={{
							flex: 1,
							padding: 20,
							maxHeight: height - 240,
							width: "100%",
							backgroundColor: COLORS.bg.card,
							borderRadius: 8,
							gap: 20,
						}}
					>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								justifyContent: "space-between",
							}}
						>
							<CustomText
								style={{
									fontSize: 20,
								}}
							>
								Invoice
							</CustomText>

							<IconButton onPress={onClose}>
								<AntDesign name="close" />
							</IconButton>
						</View>
						<WebView
							source={{ uri: invoice_url! }}
							style={{
								flex: 1,
								borderRadius: 4,
							}}
							setDisplayZoomControls
							setBuiltInZoomControls
							originWhitelist={["*"]}
						/>
					</View>
				</View>
			</Modal>
		</>
	);
}
