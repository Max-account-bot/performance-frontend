<template>
  <div id="app">
    <header class="app-header">
      <h1>绩效管理系统</h1>
    </header>
    <main class="app-main">
      <router-view />
    </main>
    <nav class="bottom-nav">
      <router-link to="/submit">
        <span class="nav-icon">&#x1F4DD;</span>
        <span class="nav-label">填报</span>
      </router-link>
      <router-link to="/summary">
        <span class="nav-icon">&#x1F4CA;</span>
        <span class="nav-label">汇总</span>
      </router-link>
      <router-link to="/approval">
        <span class="nav-icon">&#x2705;</span>
        <span class="nav-label">审批</span>
      </router-link>
    </nav>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: #f0f2f5;
  color: #333;
  min-height: 100vh;
}
.app-header {
  background: linear-gradient(135deg, #1890ff, #36cfc9);
  color: white;
  text-align: center;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.app-header h1 {
  font-size: 22px;
  font-weight: 600;
}
.app-main {
  padding: 20px 16px 80px;
  max-width: 900px;
  margin: 0 auto;
}
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: white;
  border-top: 1px solid #e8e8e8;
  padding: 8px 0 env(safe-area-inset-bottom, 8px);
  box-shadow: 0 -2px 8px rgba(0,0,0,0.06);
  z-index: 100;
}
.bottom-nav a {
  flex: 1;
  text-align: center;
  text-decoration: none;
  color: #999;
  font-size: 12px;
  padding: 4px 0;
  transition: color 0.2s;
}
.bottom-nav a .nav-icon {
  display: block;
  font-size: 22px;
  margin-bottom: 2px;
}
.bottom-nav a.router-link-active {
  color: #1890ff;
  font-weight: 600;
}
</style>
