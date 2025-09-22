import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index';

import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';

// PrimeVue components
import Menubar from 'primevue/menubar';
import InputText from 'primevue/inputtext';
import Avatar from 'primevue/avatar';

// CSS
import 'primeicons/primeicons.css';
import './index.css';

const app = createApp(App);

app.use(router);
app.use(PrimeVue);
app.use(ToastService);

// Register components globally
app.component('Menubar', Menubar);
app.component('InputText', InputText);
app.component('Avatar', Avatar);

app.mount('#app');
