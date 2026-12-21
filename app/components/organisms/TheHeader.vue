<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { navItems, type NavItem } from '~/data/homepage'
import TeslaLogo from '~/components/atoms/TeslaLogo.vue'
import NavIcon from '~/components/atoms/NavIcon.vue'

const activeDropdown = ref<string | null>(null)
const mobileMenuOpen = ref<boolean>(false)
const imageErrors = reactive<Record<string, boolean>>({})

const handleImageError = (url: string) => {
  imageErrors[url] = true
}

const openDropdown = (id: string) => {
  activeDropdown.value = id
}

const closeDropdown = () => {
  activeDropdown.value = null
}

const toggleDropdown = (id: string) => {
  if (activeDropdown.value === id) {
    closeDropdown()
  } else {
    openDropdown(id)
  }
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  if (mobileMenuOpen.value) {
    closeDropdown()
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    closeDropdown()
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="tesla-header">
    <div class="nav-bar">
      <div class="nav-left">
        <TeslaLogo />
      </div>

      <nav class="nav-center desktop-nav" aria-label="Main Navigation">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="nav-item-btn"
          :class="{ active: activeDropdown === item.id }"
          @mouseenter="openDropdown(item.id)"
          @click="toggleDropdown(item.id)"
        >
          {{ item.name }}
        </button>
      </nav>

      <div class="nav-right">
        <div class="desktop-icons">
          <button class="icon-btn" aria-label="Help">
            <NavIcon name="help" :size="20" />
          </button>
          <button class="icon-btn" aria-label="Globe">
            <NavIcon name="globe" :size="20" />
          </button>
          <button class="icon-btn" aria-label="User">
            <NavIcon name="user" :size="20" />
          </button>
        </div>
        <button
          class="icon-btn mobile-menu-btn"
          aria-label="Menu"
          @click="toggleMobileMenu"
        >
          <NavIcon :name="mobileMenuOpen ? 'close' : 'menu'" :size="24" />
        </button>
      </div>
    </div>

    <!-- Backdrop Overlay -->
    <div
      v-if="activeDropdown"
      class="dropdown-backdrop"
      @click="closeDropdown"
    />

    <!-- Mega Dropdown Menu -->
    <div
      v-if="activeDropdown"
      class="mega-dropdown"
      @mouseleave="closeDropdown"
    >
      <div class="dropdown-content-container">
        <template v-for="item in navItems" :key="item.id">
          <div v-if="activeDropdown === item.id" class="dropdown-panel">
            <!-- Layout 1: cards-with-links -->
            <template v-if="item.type === 'cards-with-links'">
              <div class="dropdown-grid cards-with-links-grid">
                <div v-if="item.cards" class="cards-wrapper">
                  <div v-for="card in item.cards" :key="card.title" class="nav-card">
                    <div class="card-image-box" :class="{ 'error-box': imageErrors[card.image] }">
                      <img
                        v-if="!imageErrors[card.image]"
                        :src="card.image"
                        :alt="card.title"
                        @error="handleImageError(card.image)"
                      />
                      <div v-else class="image-placeholder" />
                    </div>
                    <span class="card-title">{{ card.title }}</span>
                    <div class="card-links">
                      <a
                        v-for="link in card.links"
                        :key="link.label"
                        :href="link.href"
                        class="nav-sub-link"
                      >
                        {{ link.label }}
                      </a>
                    </div>
                  </div>
                </div>
                <div v-if="item.sideLinks" class="side-links-wrapper">
                  <a
                    v-for="link in item.sideLinks"
                    :key="link.label"
                    :href="link.href"
                    class="side-link"
                  >
                    {{ link.label }}
                  </a>
                </div>
              </div>
            </template>

            <!-- Layout 2: columns -->
            <template v-else-if="item.type === 'columns'">
              <div class="dropdown-grid columns-grid">
                <div v-for="col in item.columns" :key="col.title" class="nav-column">
                  <h4 class="column-title">{{ col.title }}</h4>
                  <div class="column-links">
                    <a
                      v-for="link in col.links"
                      :key="link.label"
                      :href="link.href"
                      class="column-link"
                    >
                      {{ link.label }}
                    </a>
                  </div>
                </div>
              </div>
            </template>

            <!-- Layout 3: cards-only -->
            <template v-else-if="item.type === 'cards-only'">
              <div class="dropdown-grid cards-only-grid">
                <div v-if="item.cards" class="cards-wrapper cards-only">
                  <div v-for="card in item.cards" :key="card.title" class="nav-card">
                    <div class="card-image-box" :class="{ 'error-box': imageErrors[card.image] }">
                      <img
                        v-if="!imageErrors[card.image]"
                        :src="card.image"
                        :alt="card.title"
                        @error="handleImageError(card.image)"
                      />
                      <div v-else class="image-placeholder" />
                    </div>
                    <span class="card-title">{{ card.title }}</span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </template>
      </div>
    </div>

    <!-- Mobile Slide-over Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="mobile-drawer-overlay"
      @click="toggleMobileMenu"
    />
    <div :class="['mobile-drawer', { open: mobileMenuOpen }]">
      <div class="mobile-drawer-header">
        <button class="icon-btn close-btn" aria-label="Close menu" @click="toggleMobileMenu">
          <NavIcon name="close" :size="24" />
        </button>
      </div>
      <div class="mobile-drawer-content">
        <div v-for="item in navItems" :key="item.id" class="mobile-section">
          <div class="mobile-section-title">{{ item.name }}</div>
          <div class="mobile-links">
            <template v-if="item.cards">
              <a
                v-for="card in item.cards"
                :key="card.title"
                href="#"
                class="mobile-link"
                @click="mobileMenuOpen = false"
              >
                {{ card.title }}
              </a>
            </template>
            <template v-if="item.sideLinks">
              <a
                v-for="link in item.sideLinks"
                :key="link.label"
                :href="link.href"
                class="mobile-link"
                @click="mobileMenuOpen = false"
              >
                {{ link.label }}
              </a>
            </template>
            <template v-if="item.columns">
              <template v-for="col in item.columns" :key="col.title">
                <div class="mobile-sub-title">{{ col.title }}</div>
                <a
                  v-for="link in col.links"
                  :key="link.label"
                  :href="link.href"
                  class="mobile-link"
                  @click="mobileMenuOpen = false"
                >
                  {{ link.label }}
                </a>
              </template>
            </template>
          </div>
        </div>
        <div class="mobile-footer-links">
          <a href="#" class="mobile-link" @click="mobileMenuOpen = false">
            <NavIcon name="help" :size="18" /> Destek
          </a>
          <a href="#" class="mobile-link" @click="mobileMenuOpen = false">
            <NavIcon name="globe" :size="18" /> Dil / Bölge
          </a>
          <a href="#" class="mobile-link" @click="mobileMenuOpen = false">
            <NavIcon name="user" :size="18" /> Hesap
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.tesla-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height, 56px);
  background-color: #FFFFFF;
  z-index: 50;
  font-family: inherit;
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 32px;
}

.nav-left {
  display: flex;
  align-items: center;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item-btn {
  background: transparent;
  border: none;
  font-size: 14px;
  font-weight: 500;
  color: #171A20;
  padding: 6px 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.nav-item-btn:hover,
.nav-item-btn.active {
  background-color: #F4F4F4;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.desktop-icons {
  display: flex;
  align-items: center;
  gap: 4px;
}

.icon-btn {
  background: transparent;
  border: none;
  padding: 6px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #171A20;
  transition: background-color 0.2s ease;
}

.icon-btn:hover {
  background-color: #F4F4F4;
}

.mobile-menu-btn {
  display: none;
}

/* Dropdown Backdrop */
.dropdown-backdrop {
  position: fixed;
  top: var(--nav-height, 56px);
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
  z-index: 40;
}

/* Mega Dropdown */
.mega-dropdown {
  position: absolute;
  top: var(--nav-height, 56px);
  left: 0;
  right: 0;
  background-color: #FFFFFF;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  z-index: 45;
  animation: slideDown 0.25s ease-out;
  padding: 32px 48px;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-content-container {
  max-width: 1200px;
  margin: 0 auto;
}

.dropdown-grid {
  display: flex;
  justify-content: space-between;
  gap: 40px;
}

.cards-wrapper {
  display: flex;
  gap: 32px;
  flex: 1;
  justify-content: center;
}

.cards-only {
  justify-content: flex-start;
}

.nav-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 220px;
}

.card-image-box {
  width: 100%;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  background-color: transparent;
}

.card-image-box img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.card-image-box.error-box,
.image-placeholder {
  background-color: #F4F4F4;
  width: 100%;
  height: 120px;
  border-radius: 4px;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #171A20;
  margin-bottom: 8px;
}

.card-links {
  display: flex;
  gap: 16px;
}

.nav-sub-link {
  font-size: 12px;
  color: #5c5e62;
  text-decoration: underline;
  transition: color 0.2s;
}

.nav-sub-link:hover {
  color: #171A20;
}

.side-links-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 200px;
  border-left: 1px solid #e2e8f0;
  padding-left: 40px;
}

.side-link {
  font-size: 14px;
  font-weight: 500;
  color: #393c41;
  text-decoration: none;
  transition: color 0.2s;
}

.side-link:hover {
  color: #171A20;
  text-decoration: underline;
}

.columns-grid {
  justify-content: flex-start;
  gap: 80px;
}

.nav-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.column-title {
  font-size: 14px;
  font-weight: 600;
  color: #393c41;
  margin-bottom: 4px;
}

.column-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.column-link {
  font-size: 13px;
  color: #5c5e62;
  text-decoration: none;
  transition: color 0.2s;
}

.column-link:hover {
  color: #171A20;
  text-decoration: underline;
}

/* Mobile Slide-over Drawer */
.mobile-drawer-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 60;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  right: -100%;
  width: 300px;
  max-width: 80vw;
  height: 100vh;
  background-color: #FFFFFF;
  z-index: 70;
  box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15);
  transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.mobile-drawer.open {
  right: 0;
}

.mobile-drawer-header {
  display: flex;
  justify-content: flex-end;
  padding: 16px;
}

.mobile-drawer-content {
  padding: 0 24px 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.mobile-section {
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 16px;
}

.mobile-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #171A20;
  margin-bottom: 12px;
}

.mobile-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mobile-sub-title {
  font-size: 13px;
  font-weight: 600;
  color: #5c5e62;
  margin-top: 8px;
  margin-bottom: 4px;
}

.mobile-link {
  font-size: 14px;
  color: #393c41;
  text-decoration: none;
  padding: 4px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.mobile-link:hover {
  color: #171A20;
}

.mobile-footer-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
}

@media (max-width: 960px) {
  .desktop-nav,
  .desktop-icons {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .mobile-drawer-overlay {
    display: block;
  }

  .nav-bar {
    padding: 0 16px;
  }
}
</style>
