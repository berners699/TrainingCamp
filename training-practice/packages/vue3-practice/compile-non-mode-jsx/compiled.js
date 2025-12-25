import { defineComponent, createVNode as _createVNode, vModelText as _vModelText, withDirectives as _withDirectives } from "vue";
export default defineComponent({
  name: "MyComponent",
  props: {
    msg: String
  },
  setup(props) {
    return () => _createVNode("div", {
      "class": "container"
    }, [_createVNode("h1", null, [props.msg]), _withDirectives(_createVNode("input", {
      "onUpdate:modelValue": $event => props.msg = $event
    }, null), [[_vModelText, props.msg]])]);
  }
});
