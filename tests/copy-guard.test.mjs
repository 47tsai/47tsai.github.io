import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

/**
 * 文案守門測試：禁止 AI 生成類模板文案回歸。
 *
 * 背景：技能頁十條「用於…」模板說明、devices/games 分類說明、
 * 以及各處佔位文案「不知道要寫什麼」已於 2026-12-18 整組移除。
 * 本測試確保它們不會被重新加回來；要寫說明請由站主本人撰寫，
 * 並同步修改本測試的規則，不要直接繞過。
 *
 * 白名單（不檢查、不更動）：
 * - src/content/**：站主的文章內容，完全不動。
 * - llms 相關檔案（llmsConfig、llms-utils、llms.txt 端點等）：
 *   給 AI 讀的索引功能，保留。
 */

const root = fileURLToPath(new URL("..", import.meta.url));
const SCAN_DIRS = ["src/config", "src/data", "src/i18n"];
const TEXT_EXT = /\.(ts|mts|js|mjs|json|astro|svelte)$/;
const WHITELIST = [/^src\/content\//, /llms/i];

function walk(dir) {
	const out = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walk(full));
		else if (TEXT_EXT.test(entry.name)) out.push(full);
	}
	return out;
}

function scannedFiles() {
	return SCAN_DIRS.flatMap((dir) => walk(join(root, dir)))
		.map((full) => ({
			path: relative(root, full).split("\\").join("/"),
			content: readFileSync(full, "utf-8"),
		}))
		.filter(({ path }) => !WHITELIST.some((re) => re.test(path)));
}

describe("copy guard（禁止模板文案回歸）", () => {
	it("佔位文案「不知道要寫什麼」不得出現在設定/資料/i18n", () => {
		const hits = scannedFiles()
			.filter(({ content }) => content.includes("不知道要寫什麼"))
			.map(({ path }) => path);
		assert.deepEqual(hits, []);
	});

	it("skills.ts 只留技能名，不得有 description 說明欄位", () => {
		const content = readFileSync(join(root, "src/data/skills.ts"), "utf-8");
		assert.equal(/description\s*:/.test(content), false);
	});

	it("src/data 不得有「用於…」模板說明", () => {
		const hits = scannedFiles()
			.filter(
				({ path, content }) =>
					path.startsWith("src/data/") &&
					/description:\s*"用於/.test(content),
			)
			.map(({ path }) => path);
		assert.deepEqual(hits, []);
	});

	it("devices/games 分類只留短名 label，不得有分類 description", () => {
		for (const file of [
			"src/config/devicesConfig.ts",
			"src/config/gamesConfig.ts",
		]) {
			const content = readFileSync(join(root, file), "utf-8");
			// 頁面 meta 的 description: "$t:..." 是 i18n 引用，允許；
			// 直接寫死的分類說明文字禁止。
			const hits = content
				.split("\n")
				.filter((line) => /description:\s*"(?!\$t:)/.test(line));
			assert.deepEqual(hits, [], `${file} 仍有分類說明: ${hits.join(" / ")}`);
		}
	});
});
