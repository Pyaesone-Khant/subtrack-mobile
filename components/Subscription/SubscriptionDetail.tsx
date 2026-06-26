import { COLORS } from "@/constants";
import { numberFormatter } from "@/utils/numberFormatter";
import { AntDesign } from "@expo/vector-icons";
import dayjs from "dayjs";
import * as Clipboard from "expo-clipboard";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import {
	CustomModal,
	CustomText,
	IconButton,
	PaymentLogo,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { StatsData } from "../RevenueSplit/StatsData";

const DETAIL_KEYS: (keyof Partial<Subscription> | "status")[] = [
	"username",
	"start_date",
	"end_date",
	"duration_months",
	"fee",
	"payment_method",
	"status",
	"discount",
	"ss_key",
];

export function SubscriptionDetail() {
	const data = useLocalSearchParams();

	const subscription = JSON.parse(
		data?.subscription as string,
	) as Subscription;

	return (
		<ScreenWrapper
			SafeAreaViewProps={{
				style: {
					paddingBottom: 0,
				},
			}}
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
									subscriptions: JSON.stringify(subscription),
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
			/>

			<View>
				{DETAIL_KEYS?.map((key, idx, arr) => (
					<StatsData
						key={key}
						label={key}
						value={renderValue(
							key,
							subscription as Subscription & {
								status: string;
							},
						)}
						idx={idx}
						lastIdx={arr?.length - 1}
					/>
				))}
			</View>
		</ScreenWrapper>
	);
}

const renderValue = (
	key: keyof Subscription | "status",
	subscription: Subscription & { status: string },
) => {
	const value = subscription?.[key as keyof Subscription | "status"];

	switch (key) {
		case "username":
			return value;
		case "start_date":
		case "end_date":
			return dayjs(value).format("D MMM, YYYY");
		case "duration_months":
			return value + " month" + (value === 1 ? "" : "s");
		case "payment_method":
			return (
				<View
					style={{
						padding: 12,
						justifyContent: "center",
						alignItems: "flex-end",
						flex: 1,
					}}
				>
					<PaymentLogo payment={value} size={48} />
				</View>
			);
		case "fee":
		case "discount":
			return numberFormatter(value as number) + " Ks";
		case "status":
			const isActive = dayjs().isBefore(
				dayjs(subscription?.["end_date"]),
			);

			const bg = isActive ? COLORS.success.bg : COLORS.danger.bg;
			const color = isActive
				? COLORS.success.default
				: COLORS.danger.default;

			return (
				<View
					style={{
						padding: 12,
						justifyContent: "center",
						alignItems: "flex-end",
						flex: 1,
					}}
				>
					<CustomText
						style={{
							fontSize: 14,
							textTransform: "capitalize",
							textAlign: "center",
							color: color,
							backgroundColor: bg,
							paddingBlock: 8,
							paddingHorizontal: 12,
							borderRadius: 4,
						}}
					>
						{isActive ? "Active" : "Expired"}
					</CustomText>
				</View>
			);
		case "ss_key":
			return (
				<View
					style={{
						padding: 12,
						justifyContent: "center",
						alignItems: "flex-end",
						flex: 1,
					}}
				>
					<SSKeyModal {...subscription} />
				</View>
			);
		default:
			return String(value);
	}
};

const SSKeyModal = (props: Subscription) => {
	const { ss_key, username } = props;

	const [opened, setOpened] = useState<boolean>(false);
	const onClose = () => setOpened(false);

	if (!ss_key) return <CustomText>-</CustomText>;

	const copyToClipboard = async () => {
		if (!ss_key) return;
		await Clipboard.setStringAsync(ss_key?.toString());
	};

	return (
		<>
			<IconButton onPress={() => setOpened(true)}>
				<AntDesign name="eye" />
			</IconButton>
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
};
