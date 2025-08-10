<template>
  <header class="nav">
    <div class="brand"><a href="#/">NimbusGuard</a></div>
    <nav>
      <a href="#/problem">Problem</a>
      <a href="#/solution">Solution</a>
      <a href="#/cost">Cost</a>
      <a href="#/support">Support / Donate</a>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #e6e6e6;
  position: sticky;
  top: 0;
  background: #ffffff;
  z-index: 10;
}
.brand a {
  font-weight: 800;
  font-size: 1.25rem;
}
nav {
  display: flex;
  gap: 1rem;
}
nav a {
  color: inherit;
  opacity: 0.9;
}
nav a:hover {
  opacity: 1;
  text-decoration: underline;
}
</style>
