# 3D asset credits

The scene streams these CC0 1.0 GLB assets from tevy.dev. The URLs are version-pinned where the publisher provides a versioned path.

| Scene asset | Source | License |
|---|---|---|
| Fuel station canopy | https://tevy.dev/models/fuel-station | CC0 1.0 |
| Family sedan | https://tevy.dev/models/family-sedan | CC0 1.0 |
| Travel trailer / RV | https://tevy.dev/models/travel-trailer | CC0 1.0 |
| Rooftop water tower | https://tevy.dev/models/roof-water-tower | CC0 1.0 |
| Tower windmill | https://tevy.dev/models/windmill | CC0 1.0 |
| Rigged casual walker (idle / walk / wave / look-around) | https://tevy.dev/models/casual-walker | CC0 1.0 |

The GLB assets are loaded at runtime through Three.js GLTFLoader via React Three Fiber's `useGLTF`. The road, puddles, mountains, moon, lighting and interface are authored in this repository.

If an upstream asset URL changes or its host is unavailable, the corresponding model will not load. For production resilience, vendor the licensed GLBs into `public/models/` and update the paths to local files.
