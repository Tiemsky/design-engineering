# Framework and platform integration

Inspect package manifests and installed versions before choosing APIs; consult version-matched official documentation for uncertain behavior. This toolkit does not prescribe a CSS framework.

| Stack | Integration concerns |
| --- | --- |
| Vue / Nuxt | Existing composables, component props/events, route state, SSR/hydration, theme initialization, focus after navigation |
| React / Next.js | Existing state/data patterns, server/client boundaries, hydration, stable control IDs, route and error/loading behavior |
| Laravel | Inspect Blade/Livewire/Inertia or the actual frontend; preserve routes, authorization, validation, CSRF and API responses |
| Native / cross-platform mobile | Use platform semantics, dynamic text, safe areas, keyboard avoidance, offline behavior, lifecycle and native accessibility tests |

Map semantic tokens into the existing CSS variables, utility configuration, CSS modules, component theme or native theme objects. Avoid a dependency or migration merely to match a preferred toolkit stack. SSR output and client hydration should agree on initial state; test real routing and asynchronous states.

Do not claim web screenshot/axe checks cover native apps. For mobile web, test browser zoom, orientation and touch. For native, report actual platform/device/assistive technology evidence and consult current official platform standards.

Use the dedicated [framework adapters](../adapters/frameworks/README.md) for version-aware integration recipes.
