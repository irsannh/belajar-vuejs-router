import { createApp } from "vue";
import App from "./App.vue";
import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import About from "./pages/About.vue";
import ProductDetail from "./pages/ProductDetail.vue";
import NotFound from "./pages/NotFound.vue";
import ProductSearch from "./pages/ProductSearch.vue";

const router = createRouter({
  routes: [
    {
      path: "/",
      component: Home,
      props: {
        title: "Home Page"
      }
    },
    {
      path: "/home",
      redirect: "/"
    },
    {
      path: "/about",
      component: About,
      sensitive: true
    },
    {
      path: "/products/search",
      component: ProductSearch,
      name: 'product-search',
      props: route => ({
        product: route.query.products
      })
    },
    {
      path: "/products/search/:keyword",
      redirect: route => {
        return {
          name: "product-search",
          query: {
            product: route.params.keyword
          }
        }
      }
    },
    {
      path: "/products/:id(\\d+)?",
      component: ProductDetail,
      props: true
    },
    {
      path: "/users",
      component: () => import("./pages/User.vue"),
      children: [
        {
          path: "",
          name: "user",
          components: {
            default: () => import("./pages/UserProfile.vue"),
            header: () => import("./components/UserHeader.vue")
          }
        },
        {
          path: "profile",
          name: "user-profile",
          components: {
            default: () => import("./pages/UserProfile.vue"),
            header: () => import("./components/UserHeader.vue")
          }
        },
        {
          path: "order",
          name: "user-order",
          components: {
            header: () => import("./components/UserHeader.vue"),
            default: () => import("./pages/UserOrder.vue"),
            footer: () => import("./components/UserOrderFooter.vue")
          }
        },
        {
          path: "wishlist",
          name: "user-wishlist",
          components: {
            header: () => import("./components/UserHeader.vue"),
            default: () => import("./pages/UserWishlist.vue"),
            footer: () => import("./components/UserWishlistFooter.vue")
          }
        }
      ]
    },
    {
      path:"/:notfound*",
      component: NotFound,
      beforeEnter: (to, from, next) => {
        console.info(`Not Found ${to.fullPath}`);
        next();
      }
    }
  ],
  history: createWebHistory(),
});

router.beforeEach((to, from, next) => {
  console.info(`before navigation to ${to.fullPath} from ${from.fullPath}`);
  next();
});

router.afterEach((to, from) => {
  console.info(`after navigation to ${to.fullPath} from ${from.fullPath}`)
});

createApp(App).use(router).mount("#app");
