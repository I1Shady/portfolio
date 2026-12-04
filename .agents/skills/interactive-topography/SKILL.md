---
name: interactive-topography
description: Create thin elevation contours for a historical map and raised relief view with interactive highlights and a press-triggered wave.
---

# Interactive topography

Build terrain from one reproducible height field. Combine broad ridges, inlets and valleys before fine displacement. Sample and cache a regular grid. For contour lines, intersect each grid triangle with equal elevation levels and linearly interpolate edge crossings. Triangulate each cell consistently to avoid ambiguous saddle cases.

For a raised relief view, project the same grid into relief, shade slopes with low raking light and draw isolines from the same heights. Keep contours quiet behind the main scene. On primary press, capture a normalized origin and animate a wavefront toward the farthest corner; use distance to determine particle arrival time, apply a short impulse and recoil, then fade and settle. Cache the static map so only the moving layer redraws.

Test resize, keyboard operation, reduced motion and repeated presses. Keep the terrain grid modest and reuse geometry on low-power devices.

Source: https://github.com/MengTo/Skills/tree/main/agent-skills/3d/interactive-topography