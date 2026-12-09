<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HomePage from './HomePage.vue'

const { frontmatter } = useData()
</script>

<template>
  <DefaultTheme.Layout :class="{ 'fish-home': frontmatter.layout === 'home' }">
    <template v-if="frontmatter.layout === 'home'" #home-hero-before>
      <HomePage />
    </template>
  </DefaultTheme.Layout>
</template>
