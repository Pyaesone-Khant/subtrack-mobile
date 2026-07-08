import { ScreenTitle, ScreenWrapper } from "@/components/common/index";
import { SubstituteKeyForm } from "@/components/Subscription/index";
import { useLocalSearchParams } from "expo-router";

export default function Substitute() {
	const data = useLocalSearchParams();

	const subscription =
		data &&
		data?.subscription &&
		(JSON.parse(data?.subscription as string) as Subscription);

	return (
		<ScreenWrapper>
			<ScreenTitle
				title="Generate substitute Key"
				TextProps={{
					style: {
						fontSize: 18,
					},
				}}
				hasBackButton
			/>
			<SubstituteKeyForm defaultValues={subscription as Subscription} />
		</ScreenWrapper>
	);
}
