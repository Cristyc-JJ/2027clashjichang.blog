import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import HomePage from './components/HomePage.vue';
import RankingView from './components/RankingView.vue';
import AirportCatalog from './components/AirportCatalog.vue';
import AirportDetail from './components/AirportDetail.vue';
import ClientCatalog from './components/ClientCatalog.vue';
import ClientDetail from './components/ClientDetail.vue';
import AiCatalog from './components/AiCatalog.vue';
import GuideCatalog from './components/GuideCatalog.vue';
import FaqAccordion from './components/FaqAccordion.vue';
import FaqCenter from './components/FaqCenter.vue';
import DisclosureBox from './components/DisclosureBox.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage);
    app.component('RankingView', RankingView);
    app.component('AirportCatalog', AirportCatalog);
    app.component('AirportDetail', AirportDetail);
    app.component('ClientCatalog', ClientCatalog);
    app.component('ClientDetail', ClientDetail);
    app.component('AiCatalog', AiCatalog);
    app.component('GuideCatalog', GuideCatalog);
    app.component('FaqAccordion', FaqAccordion);
    app.component('FaqCenter', FaqCenter);
    app.component('DisclosureBox', DisclosureBox);
  },
} satisfies Theme;
