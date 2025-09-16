<template>
    <!-- <v-app dark> -->
    <v-app>
      <!-- <v-app-bar :clipped-left="clipped" fixed app> -->
      <v-app-bar :clipped-left="clipped" fixed flat app>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
        <!-- <v-btn icon @click.stop="miniVariant = !miniVariant">
          <v-icon>mdi-{{ `chevron-${miniVariant ? 'right' : 'left'}` }}</v-icon>
        </v-btn> -->
        <!-- <v-btn icon @click.stop="clipped = !clipped">
          <v-icon>mdi-application</v-icon>
        </v-btn> -->
        <!-- <v-btn icon @click.stop="fixed_T">
          <v-icon>mdi-minus</v-icon>
        </v-btn> -->
        <v-toolbar-title>{{ title }}</v-toolbar-title>
        <!-- <v-spacer /> -->
        <!-- <v-btn icon @click.stop="rightDrawer = !rightDrawer"> -->
        <!-- <v-btn icon @click.stop="rightDrawer_T">
          <v-icon>mdi-menu</v-icon>
        </v-btn> -->
      </v-app-bar>
  
      <!-- <v-navigation-drawer v-model="drawer" :mini-variant="miniVariant" :clipped="clipped" fixed app> -->
      <v-navigation-drawer v-model="drawer" :mini-variant="miniVariant" :clipped="clipped" fixed app>
        <!-- <v-btn icon @click="drawer = false" class="close-button">
          <v-icon>mdi-close</v-icon>
        </v-btn> -->
        <v-list>
          <!-- <v-list-item v-for="(item, i) in items" :key="i" :to="item.to" router exact> -->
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
  
      <v-main>
        <v-container>
          <Nuxt />
        </v-container>
      </v-main>
  
      <!-- <v-navigation-drawer v-model="rightDrawer" :right="right" temporary fixed> -->
      <!-- <v-navigation-drawer v-model="rightDrawer" :right="right" temporary fixed>
        <v-list> -->
          <!-- <v-list-item @click.native="right = !right"> -->
          <!-- <v-list-item @click.native="toggleRight_T">
            <v-list-item-action>
              <v-icon light>
                mdi-repeat
              </v-icon>
            </v-list-item-action>
            <v-list-item-title>Switch drawer (click me)</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-navigation-drawer> -->
      <v-footer :absolute="!fixed" app>
      <!-- <v-footer :absolute="!fixed"> -->
        <span>&copy; {{ new Date().getFullYear() }}</span>
      </v-footer>
    </v-app>
  </template>
  
  <script>
  export default {
    name: 'DefaultLayout',
    data() {
      return {
        drawer: false,
        // clipped: false,
        // fixed: false,
        // fixed: true,
        // miniVariant: false,
        // right: true,
        // right: false,
        // rightDrawer: false,
        title: 'Vuetify.js',
  
        items: [
          {
            // icon: 'mdi-apps',
            icon: 'mdi-human-greeting',
            title: 'Welcome',
            // to: '/aa'
            // to: '/'
            // to: { name: "index", query: { q: "sakko", x: "hey", hash: "#test"} },
            to: { name: "index", query: { q: "sakko", x: "hey"}, hash: "#test"},
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'Inspire',
            // to: '/inspire'
            to: { name: "inspire", query: {q: "iii", x: "yyyy"}, hash: "#taerer"},
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'aa',
            to: '/aa'
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'Search',
            to: '/manga/search'
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'Search_1',
            to: '/manga/search_1'
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'User',
            // to: '/manga/search_1'
            to: { name: "users"},
          },
          {
            icon: 'mdi-chart-bubble',
            title: 'User-id',
            // to: '/manga/search_1'
            to: { name: "users-id", params: { id: 10 }},
          },
          {
            icon: 'mdi-human-greeting',
            title: 'Posts Using PostID',
            // to: '/manga/search_1'
            to: { name: "posts-postId", params: { postId: 11 }},
          },
          {
            icon: 'mdi-moon',
            title: 'posts',
            // to: '/manga/search_1'
            to: { name: "posts", params: { search: 12 }},
          },
          {
            icon: 'mdi-human-greeting',
            title: 'posts-search',
            // to: '/manga/search_1'
            to: { name: "posts-search", params: { search: 13 }},
          },
        ],
      }
    },
    methods: {
      toggleRight_T() {
        this.right = !this.right;
        console.log("toggleRight_T = " + this.right);
      },
      rightDrawer_T() {
        this.rightDrawer = !this.rightDrawer;
        console.log("rightDrawer_T = ", this.rightDrawer);
      },
      fixed_T() {
        this.fixed = !this.fixed;
        console.log('fixed_T = ', this.fixed);
      }
    },
    mounted() {
      console.log("state", this.$nuxt.$store.state);
    },
    computed: {
      // drawer() {
      //   return this.$nuxt.$store.state.drawer;
      // },
      drawer: {
        get () {
          return this.$nuxt.$store.state.drawer;
        },
        set(newVal) {
          console.log("Old Value", this.$nuxt.$store.state.drawer);
          console.log("New value", newVal);
          this.$store.commit("set_drawer", newVal);
          console.log("New Value State", this.$nuxt.$store.state.drawer);
        }
      },
      fixed: {
        get () {
          return this.$nuxt.$store.state.fixed;
        },
        set(newVal) {
          console.log("Old Value", this.$nuxt.$store.state.fixed);
          console.log("New value", newVal);
          this.$store.commit("set_fixed", newVal);
          console.log("New Value State", this.$nuxt.$store.state.fixed);
        }
      },
    },
  }
  </script>
  
  <style>
  .close-button {
    /* position: absolute; */
    top: 10;
    right: -210px;
    margin: 1px;
  }
  </style>
  