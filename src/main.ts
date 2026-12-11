import { createApp } from "vue";
import { IonicVue } from "@ionic/vue";
import router from "./router";

import App from "./App.vue";

/* Core CSS required for Ionic components to work properly */
import "@ionic/vue/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/vue/css/padding.css";
import "@ionic/vue/css/float-elements.css";
import "@ionic/vue/css/text-alignment.css";
import "@ionic/vue/css/text-transformation.css";
import "@ionic/vue/css/flex-utils.css";
import "@ionic/vue/css/display.css";

/* Ionic Dark Mode */
import "@ionic/vue/css/palettes/dark.always.css";
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
/* import '@ionic/vue/css/palettes/dark.system.css'; */

/* Custom theming styles */
import "./theme/global.css";

const app = createApp(App).use(IonicVue, {
  focusManagerPriority: ["heading", "content"],
  hardwareBackButton: true,
  experimentalCloseWatcher: true
}).use(router);

router.isReady().then(() => {
  app.mount("#app");
});
