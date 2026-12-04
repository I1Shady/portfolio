# Portfolio agent instructions

## 3D scene work
- Read the relevant skill in `.agents/skills/` before changing the Three.js world.
- Preserve the existing React Three Fiber + Three.js renderer and the current portfolio UI.
- The world concept is a walkable roadside railway/desert stop: keep the railway visible as a continuous visual anchor through the scene.
- Favor procedural low-poly geometry and instancing over large downloaded assets where possible.
- Target Intel HD 5500-class integrated graphics: cap device pixel ratio at 1.15, avoid expensive volumetrics and high-poly meshes, keep shadows disabled unless proven affordable, and keep particle counts modest.
- Keep keyboard movement, camera follow and mobile layout functional. Respect reduced-motion preferences when adding continuous effects.
- Do not introduce a second renderer or a heavy post-processing stack.
