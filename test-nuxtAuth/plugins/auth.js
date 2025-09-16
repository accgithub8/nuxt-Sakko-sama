// // plugins/auth.js
// export default function ({ app }) {
//     app.$auth.onRedirect((to, from) => {
//         // Customize the redirect behavior after login/logout
//         // For example, redirecting to the homepage after login
//         if (from === '/login' && to === '/') {
//             return '/dashboard';
//         }
//         return to;
//     });
// }