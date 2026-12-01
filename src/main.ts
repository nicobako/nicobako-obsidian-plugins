import { Plugin } from "obsidian";
import { registerDailyNoteCommands } from "./features/daily-note";

/**
 * Nicobako: a single Obsidian plugin that hosts a collection of small tools.
 *
 * Obsidian prefixes every command with the plugin name, so all commands show up
 * in the command palette as "Nicobako: ...". Each tool lives in src/features/
 * and exposes a register function that is called from onload().
 */
export default class NicobakoPlugin extends Plugin {
	async onload() {
		registerDailyNoteCommands(this);
	}
}
