import { COLORS } from "@/constants";
import { Modal, ModalProps, View } from "react-native";

type CustomModalProps = {
	children: React.ReactNode;
	visible: boolean;
} & Omit<ModalProps, "visible" | "children">;

export function CustomModal({ children, visible }: CustomModalProps) {
	return (
		<Modal
			visible={visible}
			transparent
			backdropColor={"transparent"}
			animationType="fade"
		>
			<View
				style={{
					flex: 1,
					backgroundColor: COLORS.bg.modalOverlay,
					alignItems: "center",
					justifyContent: "center",
					padding: 40,
				}}
			>
				{children}
			</View>
		</Modal>
	);
}
