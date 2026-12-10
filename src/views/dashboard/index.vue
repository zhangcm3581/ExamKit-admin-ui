<template>
  <div class="dashboard-container">
    <AdminDashboard v-if="canViewDashboard" />
    <Greeting v-else />
    <IcpFooter />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import IcpFooter from "@/components/IcpFooter/index.vue";
import { useUserStore } from "@/store/modules/user-store";
import { DASHBOARD_ROLES } from "@/constants";
import AdminDashboard from "./components/AdminDashboard.vue";
import Greeting from "./components/Greeting.vue";

defineOptions({
  name: "Dashboard",
  inheritAttrs: false,
});

const userStore = useUserStore();
const canViewDashboard = computed(() =>
  Boolean(userStore.userInfo.roles?.some((r) => DASHBOARD_ROLES.includes(r)))
);
</script>

<style lang="scss" scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 64px);
  padding: 14px 32px 28px;
  background: #fafafa;
}

@media (max-width: 992px) {
  .dashboard-container {
    min-height: 0;
    padding: 12px 12px 24px;
  }
}
</style>
