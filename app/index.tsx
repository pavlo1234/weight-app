import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Toast from "react-native-toast-message";

import { WeightIndicator } from "@/components/WeightIndicator";
import { MeasurementsList } from "@/components/MeasurementsList";
import { SaveController } from "@/components/SaveController";
import { TareController } from "@/components/TareController";
import { HealthIndicator } from "@/components/HealthIndicator";

export default function Index() {
	return (
		<SafeAreaView
			style={{
				display: "flex",
				flexDirection: "column",
				flex: 1,
				alignItems: "center",
				justifyContent: "space-around",
				gap: 10,
			}}
		>
			<Toast topOffset={70} />
			<HealthIndicator />
			<WeightIndicator style={{ marginTop: "25%" }} />
			<View
				style={{
					display: "flex",
					flexDirection: "row",
					width: "100%",
					alignSelf: "stretch",
					justifyContent: "center",
					gap: 20,
				}}
			>
				<TareController />
				<SaveController />
			</View>
			<MeasurementsList
				style={{
					alignSelf: "stretch",
					height: "50%",
				}}
			/>
		</SafeAreaView>
	);
}
