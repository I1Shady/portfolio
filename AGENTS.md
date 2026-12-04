# Portfolio agent instructions

## 3D scene direction
- The approved art direction is the supplied cinematic night roadside / desert gas-station reference: purple-magenta moonlit sky, distant dark mountains, wet reflective asphalt, neon-trimmed low roadside building, classic dark sedan, vintage RV, windmill, utility poles and a water tower. A lone beanie-wearing traveler is the foreground hero.
- Remove the railway/desert-stop concept and all unrelated railway scene objects/assets. Do not retain a railway as a visual anchor.
- Keep the existing React Three Fiber + Three.js renderer and the portfolio overlay UI.
- Prioritize visual fidelity: layered geometry, coherent materials, detailed silhouettes, believable scale, strong composition, atmospheric fog, moonlight, practical neon and warm window lighting, puddle reflections and rich night color.
- Do not impose the previous Intel HD 5500 performance ceiling, DPR 1.15 cap, low-poly-only rule, or blanket shadow/volumetric restrictions. Use high-quality geometry, antialiasing, shadows and higher pixel ratio where appropriate. Still avoid needless per-frame allocations and keep rendering stable.
- Preserve keyboard movement, camera follow, pointer look, scroll exploration, navigation and responsive layout.
- Do not introduce a second renderer. Keep visual effects within the current Three.js pipeline.
