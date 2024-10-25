// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from "vue";
import App from "./App";
import router from "./router";
import Antd from 'ant-design-vue';

import 'ant-design-vue/dist/antd.css';


Vue.use(Antd);
Vue.config.productionTip = false;
const RulesPlugin = {
  install(Vue) {
    Vue.mixin({
      created() {
        //console.log('----rules---', this.$options, this.$watch, this.$options.rules, this.$options.hasOwnProperty('rules'))
        if (this.$options.hasOwnProperty("rules")) {
          // Do something with rules
          const rules = this.$options.rules;
          console.log("----rules---", rules);
          Object.keys(rules).forEach(key => {
            const rule = rules[key];
            this.$watch(key, newValue => {
              const result = rule.validate(newValue);
              if (!result) {
                console.log(rule.message);
              }
            });
          });
        }
      }
    });
  }
};

//Vue.use(RulesPlugin)

/* eslint-disable no-new */
new Vue({
  el: "#app",
  router,
  components: { App },

  template: "<App/>"
});
