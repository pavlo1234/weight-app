import { View, Text } from "react-native";
import { useEffect } from "react";

import { subscribe } from "@/api/client";
import { useDeviceState } from "@/storage/deviceState";

export function WeightIndicator({ style }: { style?: any }) {
	const { currentResult: weight, refreshCurrentResult } = useDeviceState();

	useEffect(() => {
		subscribe("data", (event) => {
			const { weight } = JSON.parse(event.data);
			refreshCurrentResult(weight / 1000.0);
		});
	}, []);

	return (
		<View
			style={{
				display: "flex",
				flexDirection: "row",
				alignItems: "center",
				gap: 10,
				...style,
			}}
		>
			<Text style={{ fontSize: 45 }}>{weight.toFixed(2)}</Text>
			<Text style={{ fontSize: 45, fontWeight: "bold" }}>kg</Text>
		</View>
	);
}
