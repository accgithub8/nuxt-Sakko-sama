// import colors from 'vuetify/es5/util/colors'
import colors from 'vuetify/es5/util/colors';

export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: '%s - front-for-myC',
    title: 'front-for-myC',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
  ],

  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/auth',
  ],

  // Axios module configuration
  axios: {
    baseURL: '/', // Adjust the URL based on your backend server configuration
    // baseURL: 'http://localhost:3000', // Adjust the URL based on your backend server configuration
  },

  // Auth module configuration
  // auth: {
  //   strategies: {
  //     local: {
  //       endpoints: {
  //         login: { url: '/login', method: 'post', propertyName: 'token' },
  //         user: { url: '/user', method: 'get', propertyName: 'user' },
  //         logout: false, // If you want to enable logout functionality, change this to { url: '/logout', method: 'post' }
  //       },
  //       tokenType: 'Bearer',
  //       tokenName: 'Authorization',
  //     },
  //   },
  // },

  // env: {
  //   apiUrl: 'http://localhost:3000/api',
  // },

  // // Modules: https://go.nuxtjs.dev/config-modules
  // modules: [
  //   // https://go.nuxtjs.dev/axios
  //   '@nuxtjs/axios',
  //   // '@nuxtjs/auth-next'
  //   '@nuxtjs/auth',
  // ],
  // auth: {
  //   strategies: {
  //     local: {
  //       endpoints: {
  //         login: {
  //           url: 'http://localhost:3000/api/login',
  //           // url: '${process.env.apiUrl}/login',
  //           method: 'post',
  //           propertyName: 'data.token',
  //           // propertyName: false,
  //           // propertyName: 'token',
  //         },
  //         logout: {
  //           url: 'http://localhost:3000/api/logout',
  //           method: 'post',
  //         },
  //         user: {
  //           url: 'http://localhost:3000/api/user',
  //           method: 'get',
  //           // propertyName: false,
  //           propertyName: 'data.user',
  //           // propertyName: 'user',
  //         },
  //       },
  //       // tokenRequired: true,
  //       // tokenName: "authorization",
  //       // tokenType: "Bearer",
  //     },
  //   },
  //   redirect: {
  //     login: '/login',
  //     logout: '/login',
  //     home: '/',
  //   },
  // },

  // router: {
  //   middleware: ['auth'],
  // },
  // // auth: {
  // //   redirect: {
  // //     login: '/login',
  // //   },
  // //   strategies: {
  // //     local: {
  // //       token: {
  // //         property: 'accessToken',
  // //         global: true,
  // //         // required: true,
  // //         // type: 'Bearer'
  // //       },
  // //       user: {
  // //         property: 'user',
  // //         // autoFetch: true
  // //       },
  // //       endpoints: {
  // //         login: { url: 'http://localhost:4002/api/users/login', method: 'post' },
  // //         logout: { url: 'http://localhost:4002/api/users/logout', method: 'post' },
  // //         user: { url: 'http://localhost:4002/api/users/current', method: 'get' }
  // //       }
  // //     },
  // //   }
  // // },

  // // Axios module configuration: https://go.nuxtjs.dev/config-axios
  // axios: {
  //   // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
  //   baseURL: '/',
  //   // baseURL: 'http://localhost:3000/api',
  // },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  // vuetify: {
  //   customVariables: ['~/assets/variables.scss'],
  //   theme: {
  //     // dark: true,
  //     themes: {
  //       dark: {
  //         primary: colors.blue.darken2,
  //         accent: colors.grey.darken3,
  //         secondary: colors.amber.darken3,
  //         info: colors.teal.lighten1,
  //         warning: colors.amber.base,
  //         error: colors.deepOrange.accent4,
  //         success: colors.green.accent3
  //       }
  //     }
  //   }
  // },
  vuetify: {
    theme: {
      themes: {
        light: {
          primary: colors.blue.darken2,
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3
        }
      }
    }
  },


  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
  }
}
