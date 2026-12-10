<script setup lang="ts">
import { useData } from 'vitepress'
import RainGlass from './RainGlass.vue'
import KonamiGate from './KonamiGate.vue'

const { isDark } = useData()

const directory = [
  { title: '鱼之大陆', description: '主世界、NPC、地标与特殊结构', href: '/survival' },
  { title: '时空乱流', description: '副本、Boss、组队与奖励', href: '/dungeon' },
  { title: '钓鱼', description: '追漂、图鉴、技能与渔币商店', href: '/fishing' },
  { title: '抽奖箱', description: '每期奖池、物品清单与概率公示', href: '/crate' },
  { title: '特殊合成表', description: '查看服里特殊的合成配方。', href: '/recipes' },
  { title: '季节与节日', description: '温度系统与全年 10 个节日', href: '/seasons' },
]
</script>

<template>
  <div class="fish-home-page">
    <KonamiGate />
    <section class="home-hero" aria-labelledby="home-title">
      <div class="hero-background" aria-hidden="true" />
      <div class="hero-scrim" aria-hidden="true" />
      <RainGlass :dark="isDark" />

      <div class="home-wrap hero-content">
        <p class="hero-eyebrow">
          <span lang="en">KILLARDINE</span>
          <span class="hero-eyebrow-dot" aria-hidden="true">·</span>
          <span>官方游玩手册</span>
        </p>

        <div class="hero-title-row">
          <h1 id="home-title">鱼窝深处</h1>
          <img class="hero-fish hero-fish-day" src="/images/fish-outline-day.png" alt="" />
          <img class="hero-fish hero-fish-night" src="/images/fish-outline-night.png" alt="" />
        </div>

        <p class="hero-welcome">欢迎来到杀丁鱼的小窝！</p>
        <p class="hero-tagline">这里的海、鱼，以及大家一起生活的世界。</p>

        <div class="hero-actions">
          <a class="home-action home-action-primary" href="/survival">
            <span>开始阅读</span><span class="action-arrow" aria-hidden="true">→</span>
          </a>
          <a class="home-action home-action-secondary" href="/rules">服务器规则</a>
        </div>
      </div>
    </section>

    <section class="home-directory" aria-labelledby="directory-title">
      <div class="home-wrap directory-wrap">
        <div class="directory-heading">
          <h2 id="directory-title">手册目录</h2>
          <p>从这里开始</p>
        </div>

        <nav class="directory-grid" aria-label="手册目录">
          <a v-for="item in directory" :key="item.href" class="directory-item" :href="item.href">
            <span class="directory-copy">
              <strong>{{ item.title }}</strong>
              <span>{{ item.description }}</span>
            </span>
            <span class="directory-arrow" aria-hidden="true">→</span>
          </a>
        </nav>

        <footer class="home-footer">
          <span>杀丁鱼的小窝</span>
          <span lang="en">CC BY-NC-SA 4.0</span>
        </footer>
      </div>
    </section>
  </div>
</template>
