import axios from "axios";

import EventSource from "react-native-sse";

const DEVICE_URL = process.env.EXPO_PUBLIC_DEVICE_URL;

const client = axios.create({
	baseURL: DEVICE_URL,
});

const DEVICE_API = {
	tare: {
		url: "/tare",
		method: "post",
	},
	events: {
		url: DEVICE_URL + "/events",
	},
};

type TareResponse = {
	tared: boolean;
};

export async function tare(): Promise<TareResponse | null> {
	const { url, method } = DEVICE_API.tare;
	try {
		await client.request({ url, method, timeout: 3000 });
		return { tared: true };
	} catch {
		return { tared: false };
	}
}

type DeviceEvents = "data" | "status" | "error" | "open" | "close";
export const deviceEvents = new EventSource<DeviceEvents>(
	DEVICE_API.events.url,
);

export function subscribe(event: DeviceEvents, handler: (data?: any) => void) {
	deviceEvents.addEventListener(event, handler);
}
