# Continuous Story Architecture

The site is no longer a conventional multi-section business page. It is a single scroll-scrubbed 3D story following one piece of earth as it becomes a brick and ends inside a building.

## Route

`app/page.tsx` provides only the film shell: fixed brand chrome, a fixed opening title, and sparse documentary captions for the nine scenes. It avoids cards, icon grids, feature boxes, timelines, and disconnected page modules.

## Scroll Film

`components/StoryCanvas.tsx` owns the fixed full-screen canvas and registers GSAP ScrollTrigger. Scroll progress is normalized from `0` to `1` and passed into the scene, so the user scrubs the same timeline by scrolling.

## Persistent Object

`components/FactoryScene.tsx` keeps one hero mesh alive throughout the full experience. Its vertices are interpolated from a lumpy earth mass into a brick form, while material color, roughness, clearcoat, emissive glow, position, rotation, and scale evolve through the story.

## World Stages

The same scene contains terrain, cracks, stones, water, steel moulds, conveyor, kiln, cooling fans, laser scanner, truck, construction wall, and city skyline. These elements reveal by scroll range around the persistent object instead of replacing the object or cutting to separate sections.

## Camera

The camera is continuously lerped along a path from ground flyover to clay formation, mould compression, conveyor tracking, furnace orbit, scanner inspection, transportation, and final construction pullback.

## Performance Notes

The implementation uses procedural geometry because no external GLTF/HDR asset pack was provided. It still follows the requested architecture: one fixed WebGL world, one tracked object, scroll-controlled animation, bounded DPR, simple procedural materials, instanced-like repeated elements through lightweight geometry, and restrained DOM overlays.
