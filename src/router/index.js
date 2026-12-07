import { createRouter, createWebHistory } from 'vue-router';
import Blog from '../views/Blog.vue'
import AndrewsOS from '../views/AndrewsOS.vue'
import Resume from '../views/Resume.vue'

const routes = [
    { path: '/', component: AndrewsOS },
    { path: '/blog', component: Blog },
    { path: '/resume', component: Resume },
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
