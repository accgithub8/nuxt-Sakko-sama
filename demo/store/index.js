// export const state = () => ({
//     drawer: false,
//     fixed: false,
// });

// export const mutations = {
//     set_drawer(state, newDrawerState) {
//         console.log("set_drawer To", newDrawerState);
//         state.drawer = newDrawerState;
//     },
//     set_fixed(state, newfixedState) {
//         console.log("set_fixed To", newfixedState);
//         state.fixed = newfixedState;
//     },
// };

export const state = () => ({
    drawer: false,
});

export const mutations = {
    set_drawer(state, newDrawerState) {
        state.drawer = newDrawerState;
    },
};