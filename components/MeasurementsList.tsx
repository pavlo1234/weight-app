import { FlatList, View, Text } from "react-native";

import { useDeviceState } from "@/storage/deviceState";

export function MeasurementsList({ style }: { style?: any }) {
	const { results } = useDeviceState();

	return (
		<View style={style}>
			<View
				style={{
					padding: 10,
					backgroundColor: "#e0e0e0",
					borderTopWidth: 1,
					borderColor: "#ccc",
				}}
			>
				<Text style={{ fontWeight: "bold", fontSize: 16 }}>
					Попередні виміри
				</Text>
			</View>
			<FlatList
				data={results}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<View
						style={{
							display: "flex",
							flexDirection: "row",
							padding: 10,
							borderBottomWidth: 1,
							borderColor: "#ccc",
							backgroundColor: "#f9f9f9",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<Text style={{ fontSize: 15, fontWeight: "bold" }}>
							{item.timestamp}
						</Text>
						<Text style={{ fontSize: 20 }}>
							{item.weight.toFixed(2)} kg
						</Text>
					</View>
				)}
			/>
		</View>
	);
}
