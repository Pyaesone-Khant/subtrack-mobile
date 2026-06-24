import { COLORS } from "@/constants";
import { useGetExpenses } from "@/hooks/query-hooks/useExpense";
import { AntDesign } from "@expo/vector-icons";
import dayjs, { Dayjs } from "dayjs";
import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import {
	CustomText,
	IconButton,
	ScreenLoader,
	ScreenTitle,
	ScreenWrapper,
} from "../common";
import { MonthPicker } from "../Report/MonthPicker";
import { ExpenseCard } from "./ExpenseCard";

export function Expenses() {
	const [selectedMonth, setSelectedMonth] = useState<Dayjs>(dayjs());

	const { data: expenses = [], isLoading } = useGetExpenses(selectedMonth);

	return (
		<ScreenWrapper>
			<ScreenTitle
				title="Expenses"
				extra={
					<IconButton
						onPress={() => router.push(`/expenses/expense-form`)}
						backgroundColor={COLORS.accent.default}
					>
						<AntDesign name="plus" size={18} />
					</IconButton>
				}
			/>

			<View
				style={{
					gap: 20,
					flex: 1,
				}}
			>
				<MonthPicker
					value={selectedMonth}
					onChange={(date) => setSelectedMonth(date)}
				/>

				{isLoading ? (
					<ScreenLoader />
				) : (
					<View
						style={{
							gap: 8,
							flex: 1,
						}}
					>
						{expenses?.length > 0 ? (
							expenses?.map((it) => (
								<ExpenseCard key={it.id} expense={it} />
							))
						) : (
							<View
								style={{
									flex: 1,
									justifyContent: "center",
									paddingHorizontal: 20,
								}}
							>
								<CustomText
									style={{
										color: COLORS.text.secondary,
										textAlign: "center",
									}}
								>
									No expense data found for{" "}
									{dayjs(selectedMonth).format("MMMM")}!
								</CustomText>
							</View>
						)}
					</View>
				)}
			</View>
		</ScreenWrapper>
	);
}
