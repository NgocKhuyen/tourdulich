import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Trangchu.vue'
import { checkLogin } from '../stores/user'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
        path: '/',
        name: 'Trang chủ',
        component: () => import('../views/Trangchu.vue')
        },
        {
        path: '/du-lich',
        name: 'Du lịch',
        component: () => import('../views/Dulich.vue')
        },
        {
            path: '/dat-tour',
            name: 'Đặt tour',
            component: () => import('../views/Dattour.vue')
        },
        {
            path: '/tin-tuc',
            name: 'Tin tức',
            component: () => import('../views/Tintuc.vue')
        },
        {
            path: '/lien-he',
            name: 'Liên hệ',
            component: () => import('../views/Lienhe.vue')
        },
        {
            path: '/tai-khoan',
            name: 'Tài khoản',
            component: () => import('../views/Taikhoan.vue')
        },
        {
            path: '/chi-tiet',
            name: 'Chi tiết',
            component: () => import('../views/Chitiet.vue')
        },
        {
            path: '/dang-ki',
            name: 'Đăng kí',
            component: () => import('../views/Dangki.vue')
        },
        {
            path: '/dang-nhap',
            name: 'Đăng nhập',
            component: () => import('../views/Dangnhap.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/thong-tin',
            name: 'Thông tin',
            component: () => import('../views/Thongtin.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/:pathMatch(.*)*',
            name: '404',
            component: () => import('../views/404.vue')
        }
    ]
});

// Middleware để kiểm tra xem người dùng đã đăng nhập hay chưa
router.beforeEach((to, from, next) => {
    if (to.matched.some(record => record.meta.requiresAuth)) {
      if (!checkLogin()) {
        if (to.path !== '/dang-nhap') {
          next({
            path: '/dang-nhap',
          });
        } else {
          next(); // Already on /dang-nhap, no need to redirect
        }
      } else {
        next(); // User is logged in, proceed to the route
      }
    } else {
      next(); // Route doesn't require authentication, proceed
    }
});

export default router
