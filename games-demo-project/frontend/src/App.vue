
<script setup lang="ts">
import { useAuth } from "@/composables/useAuth";
const { user, logout } = useAuth()
</script>

<template>
  <div>
    <!-- päis -->
    <header>
      
      <nav class="navbar navbar-expand navbar-dark bg-dark">
        <a class="navbar-brand text-light ">PlayOrSlay</a>

        <!-- validate that user is logged in here, block off any routerlinks that unlogged in user shouldnt have access to -->
        <div class="navbar-nav">
          <RouterLink id="RL_Games" class="nav-link" to="/games">Games</RouterLink><!--  admin access only -->
          <RouterLink class="nav-link" to="/users">Users</RouterLink><!-- admin has access to /users routerlink -->
          <!-- user has access to /catalog routerlink which is /games without edit, delete or create -->
        </div>

        <RouterLink id="RL_Games" class="nav-link" to="/games">Games</RouterLink><!--  admin access only -->

        <!-- user has access to /catalog routerlink which is /games without edit, delete or create -->

        <RouterLink id="RL_Users" class="nav-link" to="/users">Users</RouterLink><!-- admin has access to /users routerlink -->
        
        <RouterLink id="RL_SignUp" class="nav-link" to="/register">Sign up</RouterLink><!-- guest only -->        
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped></style>
