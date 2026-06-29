import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import { Modal, ModalProps, View, ViewStyle } from "react-native";
import { CustomText } from "./CustomText";
import { IconButton } from "./IconButton";

type CustomModalProps = {
	children: React.ReactNode;
	title?: string;
	visible: boolean;
	onClose: () => void;
	overlayStyle?: ViewStyle;
} & Omit<ModalProps, "visible" | "children">;

export function CustomModal({
	children,
	visible,
	title = "Modal Title",
	onClose,
	...props
}: CustomModalProps) {
	return (
		<Modal
			visible={visible}
			transparent
			backdropColor={"transparent"}
			animationType="fade"
			{...props}
		>
			<View
				style={[
					{
						flex: 1,
						backgroundColor: COLORS.bg.modalOverlay,
						alignItems: "center",
						justifyContent: "center",
						padding: 24,
					},
					props.overlayStyle,
				]}
			>
				<View
					style={{
						backgroundColor: COLORS.bg.card,
						padding: 16,
						width: "100%",
						borderRadius: props.overlayStyle?.borderRadius || 8,
						shadowOffset: {
							width: 2,
							height: 2,
						},
						shadowColor: COLORS.accent.hover,
						shadowOpacity: 0.2,
						shadowRadius: 12,
					}}
				>
					<View
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<CustomText
							style={{
								fontSize: 20,
							}}
						>
							{title}
						</CustomText>

						<IconButton onPress={onClose}>
							<AntDesign name="close" />
						</IconButton>
					</View>
					{children}
				</View>
			</View>
		</Modal>
	);
}
