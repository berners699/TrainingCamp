import { defineComponent as r, toRefs as p, createVNode as f } from "vue";
const b = {
  type: {
    type: String,
    default: "secondary"
  },
  size: {
    type: String,
    default: "medium"
  },
  disabled: {
    type: Boolean,
    default: !1
  },
  block: {
    type: Boolean,
    default: !1
  },
  tag: {
    type: String,
    default: "button"
  },
  loading: {
    type: Boolean,
    default: !1
  },
  attrType: {
    type: String,
    default: "button"
  },
  // just for jsx
  onClick: {
    type: [Function, Array]
  }
}, n = /* @__PURE__ */ r({
  name: "SButton",
  props: b,
  setup(t, {
    slots: e,
    emit: o
  }) {
    const {
      type: a,
      size: s,
      disabled: u,
      block: c
    } = p(t), d = (l) => {
      o("click", l);
    };
    return () => {
      const l = e.default ? e.default() : "按钮", i = c.value ? "s-btn--block" : "";
      return f("button", {
        disabled: u.value,
        onClick: d,
        class: `s-btn s-btn--${a.value} s-btn--${s.value} ${i}`
      }, [l]);
    };
  }
}), y = {
  install(t) {
    t.component((n == null ? void 0 : n.name) || "按钮", n);
  }
}, k = [y], g = {
  install(t) {
    k.forEach((e) => t.use(e));
  }
};
export {
  n as Button,
  g as default
};
