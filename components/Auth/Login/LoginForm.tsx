import { CustomButton, RHFInput } from "@/components/common";
import { supabase } from "@/services/supabase";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Alert, View } from "react-native";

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
				Alert.alert("Sign In Failed!", error.message);
			}
		} catch (error) {
			console.log(error);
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
