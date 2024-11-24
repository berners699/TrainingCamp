import Vue from "vue";
import Router from "vue-router";
import upload from "@/components/upload";
import HelloWorld from "@/components/HelloWorld";
import Atemp from "@/components/Atemp";
import Index from "@/components/Index";

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: "/",
      name: "index",
      component: Index
    },
    {
      path: "/a",
      name: "Atemp",
      component: Atemp
    },
    {
      path: '/r',
      name: 'Ramda',
      component: () => import('@/components/Ramda')
    },{
      path: '/v',
      name: 'Recursion',
      component: () => import('@/components/Recursion')
    }
  ]
});
