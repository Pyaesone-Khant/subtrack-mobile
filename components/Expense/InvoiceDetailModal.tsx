import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import { Modal, useWindowDimensions, View } from "react-native";
import { WebView } from "react-native-webview";
import { CustomText } from "../common/CustomText";
import { IconButton } from "../common/IconButton";

export function InvoiceDetailModal({
	invoice_url,
	triggerBtn,
}: {
	invoice_url: string;
	triggerBtn?: React.ReactElement<any>;
}) {
	const [opened, setOpened] = useState<boolean>(false);
	const { height } = useWindowDimensions();

	const onClose = () => setOpened(false);

	return (
		<>
			{triggerBtn ? (
				React.cloneElement(triggerBtn, {
					onPress: () => setOpened(true),
				})
			) : (
				<IconButton
					onPress={() => setOpened(true)}
					backgroundColor={"transparent"}
				>
					<AntDesign name="eye" size={18} />
				</IconButton>
			)}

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
								backgroundColor: COLORS.bg.primary,
								padding: 4,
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
