import { Center, Text } from "@mantine/core";
import { type ReactNode, useMemo } from "react";
import { Loading } from "~/components/Loading";
import { useMigrations } from "~/components/Providers/migrations";
import { useSurreal } from "~/components/Providers/surreal";

export function LoadingScreen({
	children,
}: {
	children: ReactNode;
}) {
	const { isSuccess: isSurrealReady, isError } = useSurreal();
	const { isSuccess: isMigrationsReady } = useMigrations();
	const isReady = useMemo(
		() => isSurrealReady && isMigrationsReady,
		[isSurrealReady, isMigrationsReady],
	);

	if (isError) {
		return (
			<Center
				h="100vh"
				p="xl"
			>
				<Text ta="center">
					Blink could not open its database. If Blink is open in another tab,
					close that tab and reload this page.
				</Text>
			</Center>
		);
	}

	return (
		<Loading
			isReady={isReady}
			zIndex={200}
		>
			{children}
		</Loading>
	);
}
