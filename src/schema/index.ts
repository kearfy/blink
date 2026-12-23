import { useMutation } from "@tanstack/react-query";
import { type BoundQuery, RecordId } from "surrealdb";
import { useSurrealClient } from "~/components/Providers/surreal";
import * as migrations from "./migrations";

type MigrationCurrentEntry = {
	id: RecordId<"migration">;
	version: number;
};

export function useMigrate() {
	const db = useSurrealClient();
	return useMutation({
		mutationKey: ["migrations"],
		mutationFn: async () => {
			const pointer = new RecordId("migration", "current");
			// Selecting from a table that does not exist is an error
			await db.query("DEFINE TABLE IF NOT EXISTS migration");
			const res = await db.select<MigrationCurrentEntry>(pointer);
			const current = res?.version ?? 0;
			const todo = Object.entries(migrations)
				.map(
					([key, migration]) =>
						[Number.parseInt(key.slice(3)), migration] as const satisfies [
							number,
							BoundQuery,
						],
				)
				.filter(([v]) => v > current);

			for (const [version, migration] of todo) {
				console.info(`[SCHEMA] Migrating to version ${version}`);
				await db.query(migration);
				console.info("[SCHEMA] Applied migration");
				await db.upsert(pointer).content({ version });
				console.info("[SCHEMA] Updated pointer");
			}

			return true;
		},
	});
}
