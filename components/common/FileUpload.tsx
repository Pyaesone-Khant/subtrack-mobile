import { COLORS } from "@/constants";
import { AntDesign, Entypo } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { File } from "expo-file-system";
import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { InvoiceDetailModal } from "../Expense/InvoiceDetailModal";
import { CustomButton } from "./CustomButton";
import { CustomText } from "./CustomText";
import { IconButton } from "./IconButton";

type FileUploadProps = {
	uploading?: boolean;
	value: File | undefined;
	onChange: (file: File | undefined) => void;
};

export function FileUpload({ value, onChange, uploading }: FileUploadProps) {
	const [displayFilename, setDisplayFilename] = useState<string | undefined>(
		undefined,
	);

	const onSelectFile = async () => {
		try {
			const result = await DocumentPicker.getDocumentAsync({
				type: ["*/*"],
			});
			if (!result.canceled) {
				const { uri, name } = result.assets[0];
				const file = new File(uri);

				onChange(file);
				setDisplayFilename(name);
			}
		} catch (error) {
			console.error(error);
		}
	};

	const onRemoveFile = () => {
		try {
			value?.delete();
		} catch (error) {
			console.log(error);
		}
		onChange(undefined);
		setDisplayFilename(undefined);
	};

	return value ? (
		<View
			style={{
				flexDirection: "row",
				alignItems: "center",
				gap: 12,
			}}
		>
			<InvoiceDetailModal
				invoice_url={value.uri}
				triggerBtn={
					<TouchableOpacity
						activeOpacity={0.8}
						style={{
							backgroundColor: COLORS.bg.hover,
							borderWidth: 1,
							borderColor: COLORS.border.default,
							paddingBlock: 12,
							paddingHorizontal: 12,
							borderRadius: 8,
							flexDirection: "row",
							gap: 12,
							flex: 1,
						}}
					>
						<Entypo
							name="attachment"
							color={COLORS.accent.default}
							size={16}
						/>
						<CustomText
							style={{
								color: COLORS.accent.default,
								paddingRight: 16,
							}}
							numberOfLines={1}
						>
							{displayFilename}
						</CustomText>
					</TouchableOpacity>
				}
			/>
			<IconButton
				onPress={onRemoveFile}
				backgroundColor={COLORS.danger.bg}
				size={10}
				disabled={uploading}
			>
				<AntDesign
					name="delete"
					color={COLORS.danger.default}
					size={18}
				/>
			</IconButton>
		</View>
	) : (
		<CustomButton
			buttonStyle={{
				flex: 1,
				backgroundColor: COLORS.accent.light,
				borderColor: COLORS.border.default,
			}}
			onPress={onSelectFile}
			leftIcon={<AntDesign name="upload" size={16} />}
			loading={uploading}
		>
			Upload File
		</CustomButton>
	);
}
