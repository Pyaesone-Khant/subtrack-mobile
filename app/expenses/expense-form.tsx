import { ScreenTitle, ScreenWrapper } from "@/components/common/index";
import { ExpenseForm } from "@/components/Expense/index";
import { useLocalSearchParams } from "expo-router";

export default function ExpenseFormPage() {
	const data = useLocalSearchParams();

	const expense =
		data && data?.expense
			? (JSON.parse(data?.expense as string) as Expense)
			: undefined;

	return (
		<ScreenWrapper
			ScrollViewProps={{
				bounces: false,
			}}
		>
			<ScreenTitle
				title={
					(expense && Object.hasOwn(expense, "id")
						? "Update"
						: "Add New") + " Expense"
				}
				hasBackButton
				TextProps={{
					style: {
						fontSize: 18,
					},
				}}
			/>
			<ExpenseForm defaultValues={expense} isEditing={!!expense} />
		</ScreenWrapper>
	);
}
