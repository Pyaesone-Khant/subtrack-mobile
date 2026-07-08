import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import dayjs from "dayjs";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";
import {
	CustomButton,
	CustomText,
	IconButton,
	PaymentLogo,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { DeleteSubscriptionModal } from "./DeleteSubscriptionModal";
import { SSKeyModal } from "./SSKeyModal";

const SUBSCRIPTION_STATUS: (keyof Partial<Subscription> | "status" | "plan")[] =
	["status", "plan", "start_date", "end_date"];

const KEY_INFO: (keyof Partial<Subscription>)[] = [
	"username",
	"ss_key",
	"key_domain",
];

let BILLING: (keyof Partial<Subscription> | "final_amount")[] = [
	"fee",
	"payment_method",
	"discount",
	"final_amount",
];

const formatLabel = (key: string) => {
	const words = key
		.split("_")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
	return words.join(" ");
};

export function SubscriptionDetail() {
	const data = useLocalSearchParams();

	const subscription = JSON.parse(
		data?.subscription as string,
	) as Subscription;

	const renderBilling =
		subscription["discount"] > 0
			? BILLING
			: BILLING.filter((it) => it === "fee" || it === "payment_method");

	return (
		<ScreenWrapper
			SafeAreaViewProps={{
				style: {
					paddingBottom: 0,
				},
			}}
			bottomStickyItem={
				<View
					style={{
						paddingTop: 12,
						flexDirection: "row",
						gap: 12,
					}}
				>
					<CustomButton
						onPress={() => {
							router.push({
								pathname: `/subscriptions/substitute`,
								params: {
									subscription: JSON.stringify(subscription),
								},
							});
						}}
						leftIcon={<MaterialIcons name="autorenew" size={20} />}
						buttonStyle={{
							flex: 1,
							paddingHorizontal: 0,
							backgroundColor: COLORS.warning.bg,
							borderColor: COLORS.warning.bg,
						}}
						labelStyle={{
							color: COLORS.warning.default,
						}}
					>
						Substitute
					</CustomButton>
					<DeleteSubscriptionModal {...subscription} />
				</View>
			}
		>
			<ScreenTitle
				title={"Subscription Detail"}
				hasBackButton
				extra={
					<IconButton
						size={10}
						onPress={() =>
							router.push({
								pathname: `/subscriptions/form`,
								params: {
									subscription: JSON.stringify(subscription),
								},
							})
						}
					>
						<AntDesign name="edit" color={"lightblue"} />
					</IconButton>
				}
				TextProps={{
					style: {
						fontSize: 18,
					},
				}}
				backTo="/(tabs)/subscriptions"
			/>

			<View
				style={{
					gap: 24,
				}}
			>
				<View
					style={{
						gap: 8,
					}}
				>
					<CustomText>Subscription Status</CustomText>
					<View
						style={{
							borderWidth: 1,
							borderColor: COLORS.text.muted,
							borderRadius: 12,
							padding: 16,
						}}
					>
						{SUBSCRIPTION_STATUS.map((key) => (
							<KeyItem
								key={key}
								label={key}
								value={renderValue(key, subscription)}
							/>
						))}
					</View>
				</View>

				<View
					style={{
						gap: 8,
					}}
				>
					<CustomText>Key Information</CustomText>
					<View
						style={{
							gap: 8,
						}}
					>
						{KEY_INFO.map((key) => (
							<View
								key={key}
								style={{
									borderWidth: 1,
									borderColor: COLORS.text.muted,
									borderRadius: 12,
									paddingHorizontal: 16,
									paddingBlock: 8,
								}}
							>
								<KeyItem
									key={key}
									label={key}
									value={renderValue(key, subscription)}
								/>
							</View>
						))}
					</View>
				</View>

				<View
					style={{
						gap: 8,
					}}
				>
					<CustomText>Billing & Payment</CustomText>
					<View
						style={{
							gap: 8,
						}}
					>
						{renderBilling.map((key) => (
							<View
								key={key}
								style={{
									borderWidth: 1,
									borderColor: COLORS.text.muted,
									borderRadius: 12,
									paddingHorizontal: 16,
									paddingBlock: 8,
								}}
							>
								<KeyItem
									key={key}
									label={key}
									value={renderValue(key, subscription)}
								/>
							</View>
						))}
					</View>
				</View>
			</View>
		</ScreenWrapper>
	);
}

const KeyItem = ({
	label,
	value,
}: {
	label: string;
	value: React.ReactNode;
}) => {
	return (
		<View
			style={{
				flexDirection: "row",
				alignItems: "center",
				justifyContent: "space-between",
			}}
		>
			<CustomText
				style={{
					color: COLORS.text.secondary,
					paddingBlock: 8,
				}}
			>
				{formatLabel(label)}:
			</CustomText>
			{React.isValidElement(value) ? (
				value
			) : (
				<CustomText>{value}</CustomText>
			)}
		</View>
	);
};

const renderValue = (
	key: keyof Subscription | "status" | "plan" | "final_amount",
	subscription: Subscription,
) => {
	const value = subscription?.[key as keyof Subscription];

	switch (key) {
		case "username":
			return value;
		case "start_date":
		case "end_date":
			return dayjs(value).format("D MMM, YYYY");
		case "plan":
			return (
				subscription["duration_months"] +
				" month" +
				(value === 1 ? "" : "s")
			);
		case "payment_method":
			return (
				<View
					style={{
						justifyContent: "center",
						alignItems: "flex-end",
						flex: 1,
					}}
				>
					<PaymentLogo payment={value} size={36} />
				</View>
			);
		case "fee":
		case "discount":
			return numberFormatter(value as number) + " Ks";
		case "final_amount":
			return (
				numberFormatter(
					subscription["fee"] - subscription["discount"],
				) + " Ks"
			);
		case "status":
			const isActive = dayjs().isBefore(
				dayjs(subscription?.["end_date"]),
			);

			const bg = isActive ? COLORS.success.bg : COLORS.danger.bg;
			const color = isActive
				? COLORS.success.default
				: COLORS.danger.default;

			return (
				<CustomText
					style={{
						fontSize: 14,
						textTransform: "capitalize",
						textAlign: "center",
						color: color,
						backgroundColor: bg,
						paddingBlock: 6,
						paddingHorizontal: 12,
						borderRadius: 4,
					}}
				>
					{isActive ? "Active" : "Expired"}
				</CustomText>
			);
		case "ss_key":
			return (
				<View
					style={{
						flexDirection: "row",
						justifyContent: "center",
						alignItems: "center",
						gap: 4,
					}}
				>
					<CustomText>********</CustomText>
					<SSKey {...subscription} />
				</View>
			);
		case "key_domain":
			return (
				<CustomText>
					{value ? value.toString().slice(0, 3) : "-"}
				</CustomText>
			);
		default:
			return String(value);
	}
};

const SSKey = (props: Subscription) => {
	const [opened, setOpened] = useState<boolean>(false);
	const onClose = () => setOpened(false);

	if (!props.ss_key) return <CustomText>-</CustomText>;

	return (
		<>
			<IconButton onPress={() => setOpened(true)} size={8}>
				<AntDesign name="eye" size={14} />
			</IconButton>
			<SSKeyModal {...props} opened={opened} onClose={onClose} />
		</>
	);
};
