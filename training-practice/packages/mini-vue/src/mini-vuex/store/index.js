import { createStore } from "vuex";

const store = createStore({
    state() {
        return {
            count: 1
        }
    },
    mutations: {
        // state 从何而来
        add(state) {
            state.count++;
        },
        getters: {
            doubleCount(state) {
                return state.count * 2;
            }
        },
        actions: {
            add(context) {
                context.commit('add')
            }
        }
    }
});

export default store;