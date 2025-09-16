<template>
    <v-app class="custom-v-app">
        <v-navigation-drawer v-model="drawer" :mini-variant="miniVariant" :clipped="clipped" fixed app>
            <v-list>
                <v-list-item v-for="(item, i) in items" :key="i" :to="item.to" router exact>
                    <v-list-item-action>
                        <v-icon>{{ item.icon }}</v-icon>
                    </v-list-item-action>
                    <v-list-item-content>
                        <v-list-item-title>{{ item.title }}</v-list-item-title>
                    </v-list-item-content>
                </v-list-item>
            </v-list>
        </v-navigation-drawer>
        <!-- <v-app-bar-nav-icon class="appbarColor" @click.stop="drawer = !drawer" /> -->
        <v-app-bar-nav-icon color="red" @click.stop="drawer = !drawer" />
        <!-- In Lcrud -->
        <v-main class="custom-main">
            <v-container>
                <Nuxt />
            </v-container>
        </v-main>
    </v-app>
</template>

<script>
export default {
    data() {
        return {
            drawer: false,
            miniVariant: false,
            clipped: false,
            items: [
                {
                    icon: 'mdi-apps',
                    title: 'Welcome',
                    to: '/'
                },
                {
                    icon: 'mdi-chart-bubble',
                    title: 'Inspire',
                    to: '/inspire'
                },
                {
                    icon: 'mdi-chart-bubble',
                    title: 'crud',
                    to: { name: "crud" }
                }
            ]
        };
    }

}
</script>

<style lang="scss" scoped>
.custom-v-app {
    background-color: #f0f0f0;
    /* Replace with your desired background color */
}

.custom-main {
    background-color: #ac2e2e;
    /* Replace with your desired background color */
}

.appbarColor {
    background-color: #ac2e2e;
    /* Replace with your desired background color */
}
</style>