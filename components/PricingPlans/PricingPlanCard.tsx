import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { View } from "react-native";
import { CustomText, IconButton } from "../common";
import { DeletePlanModal } from "./DeletePlanModal";

export function PricingPlanCard({
	pricingPlan,
}: {
	pricingPlan: MonthlyPrice;
}) {
	const { id, month_count, price } = pricingPlan;

	return (
		<View
			style={{
				backgroundColor: COLORS.bg.modalOverlay,
				padding: 16,
				borderRadius: 8,
				borderWidth: 1,
				borderColor: COLORS.accent.glow,
				gap: 8,
			}}
		>
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-between",
					gap: 12,
				}}
			>
				<CustomText
					style={{
						color: COLORS.text.secondary,
						borderRightWidth: 1,
						borderRightColor: COLORS.accent.glow,
						width: "45%",
					}}
				>
					<CustomText
						style={{
							color: COLORS.accent.default,
							fontSize: 28,
						}}
					>
						{month_count}
					</CustomText>{" "}
					month(s):
				</CustomText>
				<CustomText
					style={{
						color: COLORS.text.secondary,
					}}
				>
					<CustomText
						style={{
							color: COLORS.accent.default,
							fontSize: 28,
						}}
					>
						{numberFormatter(price)}
					</CustomText>{" "}
					MMK
				</CustomText>
			</View>

			<CustomText
				style={{
					fontSize: 15,
					color: COLORS.text.muted,
				}}
			>
				{numberFormatter(Math.ceil(price / month_count))} MMK/month
			</CustomText>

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
							pathname: `/plans/plan-form`,
							params: {
								plan: JSON.stringify(pricingPlan),
							},
						});
					}}
					backgroundColor={"transparent"}
				>
					<AntDesign name="edit" color={"lightblue"} size={18} />
				</IconButton>
				<DeletePlanModal plan={pricingPlan} />
			</View>
		</View>
	);
}
