import { useState, useEffect } from "react";
import performance from "react-native-performance";

import { View, Text, ActivityIndicator } from "react-native";

import { MaterialIcons } from "@react-native-vector-icons/material-icons";

import { useDeviceState, DeviceStatus } from "@/storage/deviceState";

import { subscribe, deviceEvents } from "@/api/client";

export function HealthIndicator({ style }: { style?: any }) {
	const { status, lastTimeReceived, changeStatus } = useDeviceState();

	const [state, setState] = useState({
		type: "error",
		message: "Відсутнє з'єднання",
	});

	useEffect(() => {
		const TIMEOUT = 10000;
		let id = setInterval(() => {
			if (performance.now() - lastTimeReceived > TIMEOUT) {
				changeStatus(DeviceStatus.UNCONNECTED);
				deviceEvents.open();
			}
		}, TIMEOUT);
		return () => clearInterval(id);
	}, []);

	useEffect(() => {
		subscribe("error", () => {
			changeStatus(DeviceStatus.UNCONNECTED);
		});
		subscribe("status", (event) => {
			const { status } = JSON.parse(event.data);
			changeStatus(status);
		});
	}, []);

	useEffect(() => {
		switch (status) {
			case DeviceStatus.AVAILABLE:
				setState({
					type: "success",
					message: "Пристрій під'єднано",
				});
				break;
			case DeviceStatus.UNWIRED:
				setState({
					type: "error",
					message: "Кабель ваги не під'єднаний",
				});
				break;
			case DeviceStatus.WORKING:
				setState({
					type: "processing",
					message: "Триває робота",
				});
				break;
			case DeviceStatus.UNCONNECTED:
				setState({
					type: "error",
					message: "Відсутнє з'єднання",
				});
				break;
			default:
				setState({
					type: "error",
					message: "Виникла непередбачена помилка",
				});
				break;
		}
	}, [status]);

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
			<MaterialIcons
				name={state.type === "error" ? "wifi-off" : "wifi"}
				color={state.type === "error" ? "red" : "green"}
				size={20}
			/>
			<Text style={{ fontSize: 15, marginLeft: 5 }}>{state.message}</Text>
			<ActivityIndicator
				animating={status === "unconnected" || status === "working"}
			/>
		</View>
	);
}
