import { COLORS, PAYMENT_METHODS } from "@/constants";
import { useSubscriptionLogic } from "@/hooks/useSubscriptionLogic";
import { numberFormatter } from "@/utils/numberFormatter";
import { Foundation } from "@expo/vector-icons";
import dayjs, { Dayjs } from "dayjs";
import { View } from "react-native";
import { CustomText, RHFInput, RNUIDatePicker, SelectBox } from "../common";

export function SubscriptionForm({
	state,
	actions: { setValue },
	isEditing,
}: ReturnType<typeof useSubscriptionLogic> & { isEditing: boolean }) {
	const {
		control,
		currentEndDate,
		finalAmount,
		plans,
		payment_method,
		duration_months,
		startDate,
		servers,
		server_id,
		inbounds,
		inbound_id,
	} = state;

	return (
		<View
			style={{
				paddingTop: 8,
				gap: 20,
				position: "relative",
			}}
		>
			<RHFInput
				name="username"
				control={control}
				label="Username"
				rules={{
					required: "Username is required!",
				}}
				inputProps={{
					placeholder: "eg. Pyaesone Khant",
				}}
			/>

			<View
				style={{
					flexDirection: "row",
					gap: 16,
				}}
			>
				<View
					style={{
						gap: 8,
						flex: 1,
						width: "50%",
					}}
				>
					<CustomText>
						<CustomText
							style={{
								color: "red",
							}}
						>
							*
						</CustomText>{" "}
						Start Date
					</CustomText>
					<RNUIDatePicker
						date={dayjs(startDate)}
						onChange={(date: Dayjs) =>
							setValue(
								"start_date",
								dayjs(date).format("YYYY-MM-DD"),
							)
						}
						disabled={true}
					/>
				</View>
				<View
					style={{
						gap: 8,
						flex: 1,
						width: "50%",
					}}
				>
					<CustomText>End Date</CustomText>
					<View
						style={{
							backgroundColor: COLORS.bg.input,
							borderWidth: 1,
							borderColor: COLORS.border.default,
							paddingBlock: 12,
							paddingHorizontal: 12,
							borderRadius: 8,
							opacity: 0.6,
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
									color: COLORS.text.primary,
								}}
							>
								{dayjs(currentEndDate).format("DD-MM-YYYY")}
							</CustomText>

							<Foundation
								name="calendar"
								size={20}
								color={COLORS.text.secondary}
							/>
						</View>
					</View>
				</View>
			</View>

			<View
				style={{
					gap: 8,
				}}
			>
				<CustomText>
					<CustomText
						style={{
							color: "red",
						}}
					>
						*
					</CustomText>{" "}
					Duration (Months)
				</CustomText>
				<SelectBox
					options={plans.map((it) => ({
						label:
							it.month_count +
							" month(s) - " +
							numberFormatter(it.price) +
							" Ks",
						value: it.month_count,
					}))}
					value={duration_months}
					onChange={(month: string | number) =>
						setValue("duration_months", Number(month))
					}
					title="Select Plan"
					disabled={isEditing}
				/>
			</View>

			<View
				style={{
					gap: 8,
				}}
			>
				<CustomText>
					<CustomText
						style={{
							color: "red",
						}}
					>
						*
					</CustomText>{" "}
					Servers
				</CustomText>
				<SelectBox
					options={servers.map((it) => ({
						label: it.label,
						value: it.id,
					}))}
					value={server_id}
					onChange={(id: string | number) =>
						setValue("server_id", id.toString())
					}
					title="Select Server"
					disabled={isEditing}
				/>
			</View>

			<View
				style={{
					gap: 8,
				}}
			>
				<CustomText>
					<CustomText
						style={{
							color: "red",
						}}
					>
						*
					</CustomText>{" "}
					Inbounds
				</CustomText>
				<SelectBox
					options={inbounds.map((it) => ({
						label: it.remark + " | Total " + it.clientStats?.length,
						value: it.id,
					}))}
					value={inbound_id as number}
					onChange={(id: string | number) =>
						setValue("inbound_id", Number(id))
					}
					title="Select Inbound"
					disabled={!server_id || !inbounds?.length || isEditing}
				/>
			</View>

			<View
				style={{
					flexDirection: "row",
					gap: 16,
				}}
			>
				<View
					style={{
						flex: 1,
						gap: 8,
						width: "50%",
					}}
				>
					<CustomText>
						<CustomText
							style={{
								color: "red",
							}}
						>
							*
						</CustomText>{" "}
						Payment
					</CustomText>
					<SelectBox
						options={PAYMENT_METHODS.map((it) => ({
							label: it.label,
							value: it.key,
						}))}
						value={payment_method}
						onChange={(method: number | string) =>
							setValue("payment_method", method.toString())
						}
						title="Select Payment"
					/>
				</View>

				<View
					style={{
						flex: 1,
						width: "50%",
					}}
				>
					<RHFInput
						name="fee"
						control={control}
						label="Fee"
						rules={{
							required: "Fee is required!",
						}}
						inputProps={{
							placeholder: "eg. 5000",
							inputMode: "numeric",
							keyboardType: "number-pad",
							editable: !isEditing,
						}}
					/>
				</View>
			</View>

			<View
				style={{
					flexDirection: "row",
					gap: 16,
				}}
			>
				<View
					style={{
						flex: 1,
						width: "50%",
					}}
				>
					<RHFInput
						name="discount"
						control={control}
						label="Discount"
						inputProps={{
							placeholder: "eg. 2000",
							inputMode: "numeric",
							keyboardType: "number-pad",
						}}
					/>
				</View>

				<View
					style={{
						gap: 8,
						flex: 1,
						width: "50%",
					}}
				>
					<CustomText
						style={{
							marginLeft: 8,
						}}
					>
						Final Amount
					</CustomText>
					<View
						style={{
							backgroundColor: COLORS.bg.input,
							borderWidth: 1,
							borderColor: COLORS.border.default,
							paddingBlock: 12,
							paddingHorizontal: 12,
							borderRadius: 8,
							opacity: 0.6,
						}}
					>
						<CustomText
							style={{
								color: COLORS.text.primary,
							}}
						>
							{numberFormatter(finalAmount)}
						</CustomText>
					</View>
				</View>
			</View>
		</View>
	);
}
