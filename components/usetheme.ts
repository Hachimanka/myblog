"use client";

import { useCallback, useSyncExternalStore } from "react";

const THEME_EVENT = "themechange";

function subscribe(callback: () => void) {
	window.addEventListener(THEME_EVENT, callback);
	return () => window.removeEventListener(THEME_EVENT, callback);
}

const getSnapshot = () => document.documentElement.classList.contains("dark-mode");
const getServerSnapshot = () => false;

/**
 * Dark-mode state backed by the `dark-mode` class on <html>.
 * The initial class is set before paint by the inline script in app/layout.tsx.
 */
export function useTheme() {
	const isDarkMode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	const toggleDarkMode = useCallback(() => {
		const next = !document.documentElement.classList.contains("dark-mode");
		document.documentElement.classList.toggle("dark-mode", next);
		document.body.classList.toggle("dark-mode", next);
		try {
			window.localStorage.setItem("theme", next ? "dark" : "light");
		} catch {
			// Storage can be unavailable (private mode); the toggle still works for this visit.
		}
		window.dispatchEvent(new Event(THEME_EVENT));
	}, []);

	return { isDarkMode, toggleDarkMode };
}
