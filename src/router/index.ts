import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "index",
      component: () => import("../views/index.vue"),
    },
    {
      path: "/showcase",
      name: "showcase",
      component: () => import("../views/showcase/index.vue"),
    },
    {
      path: "/preview",
      name: "preview",
      component: () => import("../views/preview/index.vue"),
    },
    {
      path: "/device-bind",
      name: "device-bind",
      component: () => import("../views/device-bind/index.vue"),
    },
    {
      path: "/custom-event",
      name: "custom-event",
      component: () => import("../views/custom-event/index.vue"),
    },
    {
      name: "edit-v2",
      path: "/edit-v2",
      component: () => import("../views/edit-v2/index.vue"),
    },
    {
      name: "preview-v2",
      path: "/preview-v2",
      component: () => import("../views/preview-v2/index.vue"),
    },
    {
      name: "frame-animation",
      path: "/frame-animation",
      component: () => import("../views/frame-animation/index.vue"),
    },
  ],
});

export default router;
