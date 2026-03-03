import { Button } from "react-native";
import Toast from "react-native-toast-message";

import { tare } from "@/api/client";

export function TareController() {
	async function handleTare() {
		Toast.show({
			type: "info",
			text1: "Початок тарування.",
		});
		const data = await tare();
		if (!data?.tared) {
			Toast.show({
				type: "error",
				text1: "Не вдалось тарувати вагу",
			});
		}
	}
	return <Button title="Тарувати" onPress={handleTare} />;
}
