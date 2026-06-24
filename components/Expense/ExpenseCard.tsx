import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign } from "@expo/vector-icons";
import dayjs from "dayjs";
import { router } from "expo-router";
import { Alert, View } from "react-native";
import { CustomText, IconButton } from "../common";
import { DeleteExpenseModal } from "./DeleteExpenseModal";

export function ExpenseCard({ expense }: { expense: Expense }) {
	const { id, amount, date, description, invoice_url } = expense;

	return (
		<View
			style={{
				backgroundColor: COLORS.bg.modalOverlay,
				padding: 16,
				borderRadius: 8,
				borderWidth: 1,
				borderColor: COLORS.accent.glow,
				gap: 16,
			}}
		>
			<View
				style={{
					gap: 4,
				}}
			>
				<CustomText>{dayjs(date).format("DD MMM, YYYY")}</CustomText>
				<CustomText
					style={{
						color: COLORS.text.secondary,
					}}
				>
					<CustomText
						style={{
							color: COLORS.accent.default,
							fontSize: 36,
						}}
					>
						{numberFormatter(amount)}
					</CustomText>{" "}
					MMK
				</CustomText>
				<CustomText
					style={{
						color: COLORS.text.secondary,
					}}
				>
					Desc: <CustomText>{description}</CustomText>
				</CustomText>
			</View>
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-between",
					gap: 12,
				}}
			>
				{invoice_url && (
					<IconButton
						onPress={() => {
							Alert.alert(id);
						}}
						backgroundColor={"transparent"}
					>
						<AntDesign name="eye" size={18} />
					</IconButton>
				)}

				<View
					style={{
						flexDirection: "row",
						justifyContent: "flex-end",
						gap: 12,
					}}
				>
					<IconButton
						onPress={() => {
							router.push({
								pathname: `/expenses/expense-form`,
								params: {
									plan: JSON.stringify(expense),
								},
							});
						}}
						backgroundColor={"transparent"}
					>
						<AntDesign name="edit" color={"lightblue"} size={18} />
					</IconButton>
					<DeleteExpenseModal expense={expense} />
				</View>
			</View>
		</View>
	);
}
