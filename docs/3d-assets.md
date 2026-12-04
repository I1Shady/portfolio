# 3D scene assets and provenance

The current cinematic roadside scene is authored directly in `src/App.tsx` with Three.js / React Three Fiber geometry and materials.

## No remote model dependencies

The previous implementation referenced unverified `tevy.dev/models/.../lod0.glb` URLs. Those URLs could not be verified and have been removed. The scene no longer relies on them or on a remote HDR environment preset.

## Authored scene elements

- Fuel stop: separate foundation, occupied facade, roof, recessed window bays, canopy, entrance, lit sign and two fuel dispensers
- Traveler: original procedural character with a beanie, hoodie, face details, articulated arms and legs, and idle / walk motion
- Vehicles: authored sedan and RV forms with glazing, wheels, lights, trim and rooftop equipment
- Landmark props: water tower, rotating windmill, utility poles and overhead lines
- Environment: displaced terrain, layered mountain silhouettes, gradient sky, moon, stars, fog, asphalt grain, lane markings and reflective puddles

## External asset catalog research

Polyfork's public catalog documents GLB delivery at `https://polyfork.dev/cdn/{id}.glb`; its public listing marks several directly relevant hero assets (camper van, gas pump, rooftop water tower, station wagon and windmill) as Pro rather than free. No paid asset or API key is assumed by this repository. If those assets are licensed by the project owner later, they can replace the authored equivalents after their dimensions, palette and preview renders are checked.

The custom scene uses no external model files, no asset API key, and no external environment-map fetch at runtime.
