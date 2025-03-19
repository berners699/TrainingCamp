import { defineComponent, toRefs } from "vue";
import { buttonProps, type ButtonProps } from "./button-type";

export default defineComponent({
    name: 'SButton',
    props: buttonProps,
    setup(props: ButtonProps, { slots, emit }) {
        const { type, size, disabled, block } = toRefs(props);
        const handleClick = (e: MouseEvent) => {
            emit('click', e)
        }
        return () => {
            const defaultSlot = slots.default ? slots.default() : '按钮';
            const blockCls = block.value ? 's-btn--block' : '';
            return <button
                disabled={disabled.value}
                onClick={handleClick}
                class={`s-btn s-btn--${type.value} s-btn--${size.value} ${blockCls}`}>
                { defaultSlot }
            </button>;
        }
    }
})
