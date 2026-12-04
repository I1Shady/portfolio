---
name: 3d-modular-buildings
description: Model human-scale buildings for a real-time 3D environment. Use for believable streets, modular facades, entrances and rooftops that need to work from a distant approach and at eye height.
---

# 3D modular buildings

Give each building a job and a route to its front door. Block out the footprint, entrance threshold, floor heights, roof envelope and neighboring street or water level in one coordinate system. Check the approach camera, eye-height walk-up and a rear or roof view. Place a human-scale reference by the opening.

Build the base, occupied floors and crown as separate masses. Assign one silhouette feature that describes the use. Use local X across a facade, Y up, and local +Z facing out so the same bay generator can serve front, side and rear elevations. Repeat structural bays while reserving whole bays for doors and service openings. End facades cleanly at corners.

Spend geometry on stairs, rooflines, openings, braces and projecting sills where their profiles or shadows read. Use material maps for fine grain and surface wear. Instance repeating bays or merge static geometry by material within a building or spatial cell. Keep animated doors, clickable equipment and traversable collision independently addressable.

Inspect approach distance, eye height, side and rear corners, roof equipment, texture scale, light leaks and near/far levels. Preserve the existing renderer and camera behavior.

Source: https://github.com/MengTo/Skills/tree/main/agent-skills/3d/3d-modular-buildings