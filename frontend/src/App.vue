<template>
  <el-config-provider :locale="zhCn">
    <div class="app-container">
      <el-container>
        <el-header class="header">
          <div class="logo">销售管理系统</div>
        </el-header>
        <el-container>
          <el-aside width="200px" class="sidebar">
            <el-menu
              :default-active="activeMenu"
              class="sidebar-menu"
              background-color="#545c64"
              text-color="#fff"
              active-text-color="#ffd04b"
              router
            >
              <el-menu-item index="/customers">
                <el-icon><User /></el-icon>
                <span>客户管理</span>
              </el-menu-item>
              <el-menu-item index="/products">
                <el-icon><Goods /></el-icon>
                <span>产品管理</span>
              </el-menu-item>
            </el-menu>
          </el-aside>
          <el-main class="main-content">
            <router-view />
          </el-main>
        </el-container>
      </el-container>
    </div>
  </el-config-provider>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { User, Goods } from '@element-plus/icons-vue'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
  width: 100%;
}

.app-container {
  height: 100%;
}

.el-container {
  height: 100%;
}

.header {
  background-color: #409eff;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.logo {
  color: #fff;
  font-size: 20px;
  font-weight: bold;
}

.sidebar {
  background-color: #545c64;
}

.sidebar-menu {
  border-right: none;
}

.main-content {
  background-color: #f5f7fa;
  padding: 20px;
}
</style>
