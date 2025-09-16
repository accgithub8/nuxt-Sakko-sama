<template>
    <v-app-bar fixed flat app>
        <!-- <v-app-bar-nav-icon @click.stop="drawer = !drawer" /> -->
        <v-app-bar-nav-icon @click.stop="toggleDrawer" />
        <v-toolbar-title>{{ title }}</v-toolbar-title>
    </v-app-bar>
</template>

<script>
export default {
    data() {
        return {
            // drawer: false,
            title: "Vuetify.js"
        }
    },
    methods: {
        toggleDrawer() {
            console.log("!this.$store.state.drawer", !this.$store.state.drawer);
            this.$store.commit("set_drawer", !this.$store.state.drawer);
        },
    },
}
</script>

<style lang="scss" scoped></style>