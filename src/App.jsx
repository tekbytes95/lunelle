import { AppProvider, useApp } from './context/AppContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Loader from './components/common/Loader.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import Events from './pages/Events.jsx';
import EventsAdmin from './pages/EventsAdmin.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = { home: Home, about: About, menu: Services, gallery: Gallery, events: Events, 'events-admin': EventsAdmin, contact: Contact };

function Router() {
  const { route, introDone, finishIntro } = useApp();
  const Page = PAGES[route] || NotFound;
  return (
    <>
      {!introDone && <Loader onDone={finishIntro} />}
      <Layout>
        <Page />
      </Layout>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
