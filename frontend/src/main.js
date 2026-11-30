
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './assets/style.css';

const app = createApp(App);

app.directive('reveal', {
  mounted(el) {
    el.classList.add('reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      });
    });
    observer.observe(el);
  },
});

app.use(router).mount('#app');
