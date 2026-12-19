/**
 * 設備展示頁資料。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "poco-f9-ultra",
		name: "POCO F9 Ultra",
		brand: "POCO",
		category: "mobile",
		status: "active",
		specs: "16GB / 512GB",
		description: "日常主要使用的手機。",
		icon: "material-symbols:phone-android",
		featured: true,
	},
	{
		id: "acer-swift-5-sf514-54-58vk",
		name: "Swift 5 SF514-54-58VK",
		brand: "Acer",
		category: "desk",
		status: "backup",
		specs: "SF514-54-58VK",
		description: "Windows 筆電，2027 年才能再用。",
		icon: "material-symbols:laptop-mac-rounded",
		featured: false,
	},
];

export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
