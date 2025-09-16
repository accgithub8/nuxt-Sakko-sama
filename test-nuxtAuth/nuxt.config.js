import colors from 'vuetify/es5/util/colors';

export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  // ssr: false,

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: '%s - test-nuxtAuth',
    title: 'test-nuxtAuth',
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  // plugins: [
  //   { src: '~/plugins/auth.js', mode: 'client' },
  // ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
  ],

  plugins: [],
  // plugins: ['~/store/auth'],
  // modules: [
  //   '@nuxtjs/axios',
  //   '@nuxtjs/auth-next',
  // ],

  axios: {
    // baseURL: 'http://localhost:3000/api', // Set the correct backend API URL
    // baseURL: 'http://localhost:4002/api', // Set the correct backend API URL
    baseURL: '/', // Set the correct backend API URL
  },

  // env: {
  //   apiUrl: 'http://localhost:4002/api',
  //   // apiUrl: 'http://localhost:3000/api',
  // },
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/auth'
  ],
  auth: {
    redirect: {
      login: '/login'
    },
    strategies: {
      local: {
        endpoints: {
          // login: { url: 'http://localhost:3000/api/login', method: 'post', propertyName: false },
          login: { url: 'http://localhost:4002/api/users/login', method: 'post', propertyName: 'userFindOne.auth_jwt' },
          logout: { url: 'http://localhost:3000/api/users/logout', method: 'post' },
          user: { url: 'http://localhost:4002/api/users/current', method: 'get', propertyName: 'user' }
          // user: { url: 'http://localhost:3000/api/user', method: 'get', propertyName: 'user' }
        },
        tokenName: 'auth-token',
        tokenType: 'Bearer'
      }
    }
  },

  // modules: [
  //   // ...
  //   '@nuxtjs/axios',
  //   // '@nuxtjs/auth',
  //   '@nuxtjs/auth-next',
  // ],
  // auth: {
  //   strategies: {
  //     local: {
  //       token: {
  //         property: 'userFindOne.auth_jwt',
  //         // Change 'Authorization' to match your backend API's header for the JWT token
  //         // Usually, it's 'Authorization', but some APIs might use 'Bearer' instead.
  //         global: true,
  //         required: true,
  //         type: 'Bearer',
  //         name: 'auth-token'
  //       },
  //       user: {
  //         property: 'user',
  //         autoFetch: true,
  //       },
  //       endpoints: {
  //         // Change these URLs to match your backend API's login and logout endpoints
  //         login: { url: '/users/login', method: 'post' },
  //         logout: { url: '/users/logout', method: 'post' },
  //         user: { url: '/users/current', method: 'get' },
  //       },
  //       // tokenName: 'auth-token',
  //     },
  //   },
  // },

  // auth: {
  //   strategies: {
  //     local: {
  //       endpoints: {
  //         login: {
  //           url: '/users/login',
  //           method: 'post',
  //           propertyName: 'userFindOne.auth_jwt',
  //         },
  //         logout: {
  //           url: '/logout',
  //           method: 'post',
  //         },
  //         user: {
  //           url: '/users/current',
  //           method: 'get',
  //           propertyName: 'userFindOne',
  //         },
  //       },
  //       tokenName: 'auth-token',
  //       tokenType: 'Bearer'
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
  // auth: {
  //   strategies: {
  //     local: {
  //       scheme: 'refresh',
  //       token: {
  //         property: 'token',
  //         maxAge: 1800, // Set the token's expiry time to match the backend (30 minutes in seconds)
  //         global: true,
  //         // required: true,
  //         // type: 'Bearer',
  //       },
  //       refreshToken: {
  //         property: 'token',
  //         data: 'token',
  //         maxAge: 60 * 60 * 24 * 30, // Refresh token's expiry time (30 days in seconds)
  //       },
  //       user: {
  //         property: false,
  //       },
  //       endpoints: {
  //         login: { url: '/api/login', method: 'post' },
  //         logout: { url: '/api/logout', method: 'post' },
  //         user: { url: '/api/user', method: 'get' },
  //       },
  //     },
  //   },
  // },
  // axios: {
  //   baseURL: '',
  //   // baseURL: 'http://localhost:3000',
  // },
  // },

  // auth: {
  //   strategies: {
  //     local: {
  //       endpoints: {
  //         login: { url: '/api/login', method: 'post', propertyName: 'auth.user.auth_jwt' },
  //         logout: false, // The backend doesn't require a logout route, so disable it
  //         user: { url: '/api/user', method: 'get', propertyName: 'user' }
  //       },
  //       // Other auth strategy options like tokenType, autoFetchUser, etc.
  //     }
  //   },
  //   redirect: {
  //     login: '/login', // The route users should be redirected to when not logged in
  //     logout: '/', // The route users should be redirected to after logging out
  //     callback: '/login', // The route that handles the callback after the user logs in (if needed)
  //     home: '/' // The route to redirect to after login success (if not using callback)
  //   }
  // },

  // axios: {
  //   baseURL: 'http://localhost:3000', // Replace with the URL of your backend
  //   credentials: true // Allow sending credentials (cookies, authorization headers, etc.)
  // },

  // store: true,

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      dark: true,
      themes: {
        dark: {
          primary: colors.blue.darken2,
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
        },
      },
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
};
