import { createStore, useStore } from "zustand";

import performance from "react-native-performance";

const datetimeFormatter = new Intl.DateTimeFormat("en-GB", {
	dateStyle: "short",
	timeStyle: "short",
});

export enum DeviceStatus {
	AVAILABLE = "available",
	ERROR = "error",
	UNWIRED = "unwired",
	UNCONNECTED = "unconnected",
	WORKING = "working",
}

type MeasurementResult = {
	id: number;
	weight: number;
	timestamp: string;
};

type DeviceState = {
	currentResult: number;
	status: DeviceStatus;
	lastTimeReceived: number;
	results: MeasurementResult[];
	changeStatus: (value: DeviceStatus) => void;
	refreshCurrentResult: (value: number) => void;
	saveCurrentResult: () => void;
};

export const deviceState = createStore<DeviceState>()((set) => ({
	currentResult: 0,
	results: [],
	status: DeviceStatus.UNCONNECTED,
	lastTimeReceived: performance.now(),

	changeStatus: (value: DeviceStatus) => set({ status: value }),
	refreshCurrentResult: (value: number) =>
		set({ currentResult: value, lastTimeReceived: performance.now() }),
	saveCurrentResult: () => {
		const timestamp = datetimeFormatter.format(new Date());
		set((state) => ({
			results: [
				{
					id: state.results.length,
					weight: state.currentResult,
					timestamp,
				},
				...state.results,
			],
		}));
	},
}));

export function useDeviceState() {
	return useStore(deviceState);
}
