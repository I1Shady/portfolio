---
name: 3d-sky-rays
description: Add scalable sun shafts shaped by scene occlusion to a Three.js scene.
---

# 3D sky rays

Fit the effect to the existing renderer, render targets, alpha/depth path, tone mapping and post-processing order. Use one normalized world-space direction toward the sun for the sky, ray source and directional lighting.

For an occlusion-aware screen-space pass, render a dedicated sky mask, project the sun into screen space, march samples toward it, accumulate decaying sky brightness and composite in linear color before final tone mapping. Reject off-screen samples and fade when the source leaves the view. Attenuate the overlay on opaque foreground surfaces so materials retain contrast.

Start at half resolution with roughly 24–48 samples and measure the incremental frame cost. Skip the pass when its contribution is zero. Resize and dispose buffers correctly. Verify roof and foliage silhouettes interrupt shafts, camera turns remove the effect cleanly, and mobile frame time remains acceptable.

For low-power hardware, prefer a cheap static light gradient or a few transparent geometry shafts over a full post-processing pass.

Source: https://github.com/MengTo/Skills/tree/main/agent-skills/3d/3d-sky-rays