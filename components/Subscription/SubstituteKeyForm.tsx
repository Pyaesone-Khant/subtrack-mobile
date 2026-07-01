import { COLORS } from "@/constants";
import { useSubstituteKeyLogic } from "@/hooks/useSubstituteKeyLogic";
import { router } from "expo-router";
import { View } from "react-native";
import { CustomButton, CustomText, SelectBox } from "../common";

type Props = {
	defaultValues: Subscription;
};

export function SubstituteKeyForm({ defaultValues }: Props) {
	const {
		state: {
			servers,
			server_id,
			inbounds,
			inbound_id,
			isLoading,
			isKeyGenerating,
		},
		actions: { setValue, onGenerateKey },
	} = useSubstituteKeyLogic(defaultValues);

	return (
		<View
			style={{
				paddingTop: 8,
				gap: 20,
				position: "relative",
			}}
		>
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
					disabled={!server_id || !inbounds?.length}
				/>
			</View>

			<View
				style={{
					gap: 12,
					marginTop: 8,
				}}
			>
				<CustomButton
					onPress={onGenerateKey}
					loading={isKeyGenerating}
					disabled={!server_id || !inbound_id || isLoading}
				>
					Generate Key
				</CustomButton>
				<CustomButton
					buttonStyle={{
						backgroundColor: "transparent",
						flex: 1,
					}}
					labelStyle={{
						color: COLORS.accent.default,
					}}
					onPress={router.back}
					disabled={isKeyGenerating}
				>
					Cancel
				</CustomButton>
			</View>
		</View>
	);
}
