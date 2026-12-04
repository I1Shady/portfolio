---
name: 3d-sky-background
description: Create a camera-correct sky background with procedural atmosphere, horizon haze, aligned sunlight and coherent environment lighting.
---

# 3D sky background

Inspect the existing renderer, camera range, color pipeline, environment lighting and assets. Keep the current rendering backend; do not add a second renderer. Separate visible sky background, ambient/reflection environment and direct sun lighting.

Use a procedural gradient or inward-facing dome that follows camera translation but retains world orientation. Blend a warm horizon through a muted middle band into a cooler zenith. Derive the visible sun, halo and directional light from one shared direction. Keep distant silhouettes low contrast. Provide a procedural gradient immediately so the scene remains usable if an optional sky asset fails.

Keep color calculations coherent, reuse prefiltered environments and never rebuild PMREM every frame. Verify a full orbit, horizon, clipping range, dusk transitions, mobile sizing and asset failure behavior.

Source: https://github.com/MengTo/Skills/tree/main/agent-skills/3d/3d-sky-background