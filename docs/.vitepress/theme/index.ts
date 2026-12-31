import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import HomeShowcase from './components/HomeShowcase.vue'
import PostList from './components/PostList.vue'
import ProjectsView from './components/ProjectsView.vue'
import AboutView from './components/AboutView.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeShowcase', HomeShowcase)
    app.component('PostList', PostList)
    app.component('ProjectsView', ProjectsView)
    app.component('AboutView', AboutView)
  }
}
