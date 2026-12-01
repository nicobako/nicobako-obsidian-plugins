import { moment, Notice, Plugin, TFile, normalizePath } from "obsidian";

const FALLBACK_FORMAT = "YYYY-MM-DD";

export function registerDailyNoteCommands(plugin: Plugin) {
	plugin.addCommand({
		id: "open-todays-note",
		name: "Open today's note",
		callback: () => openTodaysNote(plugin),
	});
}

async function openTodaysNote(plugin: Plugin) {
	const { app } = plugin;

	// Prefer the core "Daily notes" plugin so the user's folder/format/template
	// settings are respected.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const commands = (app as any).commands;
	if (commands?.executeCommandById?.("daily-notes")) {
		return;
	}

	// Fallback: core plugin is disabled, so open (or create) YYYY-MM-DD.md at the vault root.
	const path = normalizePath(`${moment().format(FALLBACK_FORMAT)}.md`);
	let file = app.vault.getAbstractFileByPath(path);
	if (!file) {
		file = await app.vault.create(path, "");
		new Notice(`Created ${path}`);
	}
	if (file instanceof TFile) {
		await app.workspace.getLeaf(false).openFile(file);
	}
}
