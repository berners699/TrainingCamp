import { defineStore, acceptHMRUpdate } from "pinia";
import { ref } from "vue";
export const useCounterStore = defineStore("counter", {
    state: () => ({ count: 0 }),
    getters: {
        doubleCount: (state) => state.count * 2,
    },
    actions: {
        increment() {
            this.count++;
        },
    },
});

export const useStore = defineStore('user', () => {
    const count = ref(0);
    function add(num: number) {
        count.value = count.value += num;
    }
    return {
        add, count
    }
})
if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useCounterStore, import.meta.hot));
}