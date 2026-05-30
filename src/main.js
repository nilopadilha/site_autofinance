import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
// @ts-ignore
import './assets/main.css';
const app = createApp(App);
app.use(createPinia());
app.mount('#app');
//# sourceMappingURL=main.js.map