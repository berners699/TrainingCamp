import { defineComponent } from 'vue';
export const Box = defineComponent({
  props: {
    class: String
  },
  setup(props, { slots }) {
    return () => {
      return 222333;
    };
  }
});
