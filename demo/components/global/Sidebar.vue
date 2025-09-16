<template>
    <!-- <v-navigation-drawer v-model="drawer" :mini-variant="miniVariant" :clipped="clipped" fixed app> -->
    <v-navigation-drawer v-model="drawer" fixed app>
        <v-list>
            <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
                <v-list-item-action>
                    <v-icon>{{ item.icon }}</v-icon>
                </v-list-item-action>
                <v-list-item-content>
                    <v-list-item-title>{{ item.title }}</v-list-item-title>
                </v-list-item-content>
            </v-list-item>
        </v-list>
    </v-navigation-drawer>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    // icon: 'mdi-apps',
                    icon: 'mdi-human-greeting',
                    title: 'Welcome',
                    // to: '/aa'
                    to: '/'
                    // to: { name: "index", query: { q: "sakko", x: "hey", hash: "#test"} },
                    // to: { name: "index", query: { q: "sakko", x: "hey"}, hash: "#test"},
                },
                {
                    icon: 'mdi-chart-bubble',
                    title: 'Inspire',
                    to: '/inspire'
                    // to: { name: "inspire", query: {q: "iii", x: "yyyy"}, hash: "#taerer"},
                },
                {
                    icon: 'mdi-human-greeting',
                    title: 'blog',
                    to: '/Blog_2'
                    // to: { name: "inspire", query: {q: "iii", x: "yyyy"}, hash: "#taerer"},
                },
            ],
        };
    },
    computed: {
        drawer: {
            get() {
                return this.$store.state.drawer;
            },
            set(newValue) {
                this.$store.commit("set_drawer", newValue);
            }, 
        },
    },
}
</script>

<style lang="scss" scoped></style>