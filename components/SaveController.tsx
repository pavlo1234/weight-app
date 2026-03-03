import { Button } from "react-native";

import { useDeviceState } from "@/storage/deviceState";

export function SaveController() {
	const { saveCurrentResult } = useDeviceState();
	async function handleSave() {
		saveCurrentResult();
	}

	return <Button title="Зберегти" onPress={handleSave} />;
}
