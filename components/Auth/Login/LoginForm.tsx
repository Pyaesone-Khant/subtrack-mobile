import { CustomButton, RHFInput } from "@/components/common";
import { supabase } from "@/services/supabase";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { View } from "react-native";
import Toast from "react-native-toast-message";

type LoginFormData = {
	email: string;
	password: string;
};

export function LoginForm() {
	const { handleSubmit, control } = useForm<LoginFormData>();
	const [loading, setLoading] = useState(false);

	const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
		setLoading(true);
		try {
			const { error } = await supabase.auth.signInWithPassword(data);

			if (error) {
				Toast.show({
					type: "error",
					text2: error?.message,
				});
			}
		} catch (_) {
			Toast.show({
				type: "error",
				text2: "Login Failed!",
			});
		} finally {
			setLoading(false);
		}
	};

	return (
		<View className="w-full flex-col gap-4">
			<RHFInput
				name="email"
				control={control}
				label="Email"
				rules={{
					required: "Email is required!",
					pattern: {
						value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
						message: "Please enter a valid email address",
					},
				}}
				inputProps={{
					autoCapitalize: "none",
				}}
			/>

			<RHFInput
				name="password"
				control={control}
				label="Password"
				inputProps={{
					secureTextEntry: true,
				}}
				rules={{
					required: "Password is required!",
				}}
			/>

			<CustomButton
				onPress={handleSubmit(onSubmit)}
				buttonStyle={{
					marginTop: 16,
				}}
				loading={loading}
			>
				Login
			</CustomButton>
		</View>
	);
}
