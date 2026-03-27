<template>
  <div>
    <header>
      <h1><NuxtLink to="/" style="color:white;text-decoration:none">0CMS Nuxt</NuxtLink></h1>
      <nav>
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/about" style="margin-left:1rem">About</NuxtLink>
        <NuxtLink to="/contact" style="margin-left:1rem">Contact</NuxtLink>
      </nav>
    </header>
    <main class="container">
      <slot />
    </main>
    <footer>
      <p>&copy; 2026 0CMS Nuxt Example. Built with Nuxt.</p>
    </footer>
  </div>
</template>

<style>
:root { --primary: #2563eb; --secondary: #64748b; --border: #e2e8f0; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1e293b; line-height: 1.6; margin: 0; }
header { background: var(--primary); color: white; padding: 1rem; display: flex; justify-content: space-between; align-items: center; }
nav a { color: white; text-decoration: none; }
footer { background: var(--secondary); color: white; padding: 2rem; text-align: center; }
.container { max-width: 800px; margin: 0 auto; padding: 2rem; }
.card { border: 1px solid var(--border); border-radius: 8px; padding: 1rem; margin-bottom: 1rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
.accordion { border: 1px solid var(--border); border-radius: 8px; margin-bottom: 1rem; }
.accordion-item { border-bottom: 1px solid var(--border); }
.accordion-header { padding: 1rem; background: #f8fafc; cursor: pointer; font-weight: bold; }
.accordion-content { padding: 1rem; display: none; }
.accordion-item.active .accordion-content { display: block; }
</style>
