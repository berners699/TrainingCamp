import { defineComponent as p, toRefs as r, createVNode as f } from "vue";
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
}, t = /* @__PURE__ */ p({
  name: "SButton",
  props: b,
  setup(e, {
    slots: l,
    emit: o
  }) {
    const {
      type: a,
      size: s,
      disabled: d,
      block: u
    } = r(e), c = (n) => {
      o("click", n);
    };
    return () => {
      const n = l.default ? l.default() : "按钮", i = u.value ? "s-btn--block" : "";
      return f("button", {
        disabled: d.value,
        onClick: c,
        class: `s-btn s-btn--${a.value} s-btn--${s.value} ${i}`
      }, [n]);
    };
  }
}), k = {
  install(e) {
    e.component((t == null ? void 0 : t.name) || "按钮", t);
  }
};
export {
  t as Button,
  k as default
};
