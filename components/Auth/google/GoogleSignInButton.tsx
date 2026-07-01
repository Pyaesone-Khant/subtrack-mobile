import { supabase } from "@/services/supabase";
import { useEffect } from "react";

import { expo } from "@/app.json";
import { CustomButton } from "@/components/common";
import { COLORS } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import { Alert } from "react-native";
import Toast from "react-native-toast-message";

WebBrowser.maybeCompleteAuthSession();

export default function GoogleSignInButton() {
	function extractParamsFromUrl(url: string) {
		const parsedUrl = new URL(url);
		const hash = parsedUrl.hash.substring(1); // Remove the leading '#'
		const params = new URLSearchParams(hash);

		return {
			access_token: params.get("access_token"),
			expires_in: parseInt(params.get("expires_in") || "0"),
			refresh_token: params.get("refresh_token"),
			token_type: params.get("token_type"),
			provider_token: params.get("provider_token"),
			code: params.get("code"),
		};
	}

	async function onSignInButtonPress() {
		const res = await supabase.auth.signInWithOAuth({
			provider: "google",
			options: {
				redirectTo: `${expo.scheme}://google-auth`,
				queryParams: { prompt: "consent" },
				skipBrowserRedirect: true,
			},
		});

		const googleOAuthUrl = res.data.url;

		if (!googleOAuthUrl) {
			return;
		}

		const result = await WebBrowser.openAuthSessionAsync(
			googleOAuthUrl,
			`${expo.scheme}://google-auth`,
			{ showInRecents: true },
		).catch((err) => {
			Toast.show({
				type: "error",
				text2: err?.message || err,
			});
		});

		if (result && result.type === "success") {
			const params = extractParamsFromUrl(result.url);

			if (params.access_token && params.refresh_token) {
				return await supabase.auth.setSession({
					access_token: params.access_token,
					refresh_token: params.refresh_token,
				});
			} else {
				console.error("onSignInButtonPress - setSession - failed");
				// sign in/up failed
				Alert.alert(
					"Sign In Failed!",
					"Failed to sign in with google. Please try again later!",
				);
			}
		}
	}

	// to warm up the browser
	useEffect(() => {
		WebBrowser.warmUpAsync();

		return () => {
			WebBrowser.coolDownAsync();
		};
	}, []);

	return (
		<>
			<CustomButton
				onPress={onSignInButtonPress}
				leftIcon={
					<AntDesign
						name="google"
						size={20}
						style={{
							color: COLORS.text.white,
						}}
					/>
				}
			>
				Continue with Google
			</CustomButton>
		</>
	);
}
