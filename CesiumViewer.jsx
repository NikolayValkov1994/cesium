// src/CesiumViewer.jsx
import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

function CesiumViewer() {
	const viewerRef = useRef(null);

	useEffect(() => {
		Cesium.Ion.defaultAccessToken =
			"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIwOGJkNTExNS0yNGJlLTRmNzAtOTlhOS05NDcxNjE5NDYyMWIiLCJpZCI6MzM3MjM4LCJpYXQiOjE3NTY3MzQyMTB9.SvnK-95wwgtKobaaBcuIgT5eZjD1BwgK9x_RdlB32oM";

		const addTileSet = async () => {
			const viewer = new Cesium.Viewer(viewerRef.current, {
				shouldAnimate: true,
				shadows: true,
				terrainProvider:
					await Cesium.CesiumTerrainProvider.fromIonAssetId(1, {
						requestVertexNormals: true,
						requestWaterMask: true,
					}),
			});

			viewer.scene.globe.enableLighting = true;
			viewer.scene.shadowMap.enabled = true;
			viewer.scene.shadowMap.softShadows = true;
			viewer.scene.shadowMap.size = 2048;

			// Optional: enable FXAA for smoother visuals
			viewer.scene.postProcessStages.fxaa.enabled = true;
			viewer.resolutionScale = window.devicePixelRatio;

			// Optional: depth testing for realism
			// viewer.scene.globe.depthTestAgainstTerrain = true;

			// Define a position (longitude, latitude, height)
			const position = Cesium.Cartesian3.fromDegrees(
				8.476981647693018,
				47.34847366107701,
				610
			);

			const position2 = Cesium.Cartesian3.fromDegrees(
				8.47695149719227,
				47.34842176244056,
				594
			);

			// Optional orientation (heading, pitch, roll)
			const heading = Cesium.Math.toRadians(90); // Facing east
			const pitch = 0;
			const roll = 0;
			const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
			const orientation = Cesium.Transforms.headingPitchRollToFixedFrame(
				position,
				hpr
			);

			const orientation2 = Cesium.Transforms.headingPitchRollToFixedFrame(
				position2,
				hpr
			);

			// Load the GLB model
			const model = await Cesium.Model.fromGltfAsync({
				url: "./drone.glb", // Replace with the correct path to your .glb file
				modelMatrix: orientation,
				scale: 4.0,
			});

			const model2 = await Cesium.Model.fromGltfAsync({
				url: "./hive.glb", // Replace with the correct path to your .glb file
				modelMatrix: orientation2,
				scale: 1.0,
			});

			// Add the model to the scene
			viewer.scene.primitives.add(model);
			viewer.scene.primitives.add(model2);

			// Optionally, fly to the model
			viewer.camera.flyTo({
				destination: position,
				duration: 2,
			});

			try {
				const tileset =
					await Cesium.createGooglePhotorealistic3DTileset();
				viewer.scene.primitives.add(tileset);
			} catch (error) {
				console.log(`Failed to load tileset: ${error}`);
			}
		};

		addTileSet();
	}, []);

	return <div ref={viewerRef} style={{ width: "100%", height: "100vh" }} />;
}

export default CesiumViewer;
