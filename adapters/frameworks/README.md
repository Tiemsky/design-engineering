# Framework integration

Core rules, findings and quality contracts do not depend on a framework or CSS library. Use the relevant recipe after inspecting installed versions:

- [Vue 3](vue3/README.md), [Nuxt](nuxt/README.md), [React](react/README.md), [Next.js](nextjs/README.md).
- [Laravel Blade](laravel-blade/README.md), [Livewire](livewire/README.md).
- [Tailwind CSS](tailwind/README.md), [Bootstrap](bootstrap/README.md).
- [React Native / Flutter](mobile/README.md).

These adapters map tokens, component conventions and verification needs. They do not silently install dependencies, generate backend code or claim app compatibility without project execution. The token exporter produces CSS custom properties or resolved JSON; native unit/type conversion remains explicit.
