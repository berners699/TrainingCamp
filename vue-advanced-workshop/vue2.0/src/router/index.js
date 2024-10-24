import Vue from "vue";
import Router from "vue-router";
import upload from "@/components/upload";
import HelloWorld from "@/components/HelloWorld";
import Atemp from "@/components/Atemp";

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: "/",
      name: "upload",
      component: upload
    },
    {
      path: "/a",
      name: "Atemp",
      component: Atemp
    }
  ]
});
