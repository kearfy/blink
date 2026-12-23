import { createWasmWorkerEngines } from "@surrealdb/wasm";
import WorkerAgent from "@surrealdb/wasm/worker?worker";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Surreal } from "surrealdb";
import { SurrealProvider } from "./surreal";

const queryClient = new QueryClient();
const surrealClient = new Surreal({
	engines: createWasmWorkerEngines({
		createWorker: () => new WorkerAgent(),
	}),
	codecOptions: { useNativeDates: true },
});

import { MantineProvider } from "@mantine/core";
import { MANTINE_THEME } from "../../utils/mantine";
import { MigrationsProvider } from "./migrations";

export function Providers({ children }: { children: ReactNode }) {
	return (
		<QueryClientProvider client={queryClient}>
			<SurrealProvider
				client={surrealClient}
				// The engine stores this with SurrealKV in the browser's Origin
				// Private File System, which only one tab at a time can open
				endpoint="indxdb://blink-v4"
				params={{
					namespace: "blink",
					database: "blink",
				}}
			>
				<MigrationsProvider>
					<MantineProvider theme={MANTINE_THEME}>{children}</MantineProvider>
				</MigrationsProvider>
			</SurrealProvider>
		</QueryClientProvider>
	);
}
