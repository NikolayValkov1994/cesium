// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			cesium: "cesium",
		},
	},
	define: {
		CESIUM_BASE_URL: JSON.stringify("/cesium"),
	},
	build: {
		rollupOptions: {
			external: [],
		},
	},
	server: {
		fs: {
			allow: ["."],
		},
	},
});
