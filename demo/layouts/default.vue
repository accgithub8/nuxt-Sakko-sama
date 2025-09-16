<template>
  <v-app>
    <!-- <Sidebar></Sidebar> -->
    <Sidebar></Sidebar>
    <Topbar></Topbar>
    <v-main>
      <v-container>
        <Nuxt />
      </v-container>
    </v-main>
    <Footer></Footer>
  </v-app>
</template>

<script>
import Sidebar from '@/components/global/Sidebar'
import Topbar from '@/components/global/Topbar'
import Footer from '@/components/global/Footer'

export default {
  name: 'DefaultLayout',
  data() {
    return {
      // drawer: false,
    }
  },
  components: {
    Sidebar,
    Topbar,
    Footer,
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
