import { AppRouter } from './routes';
import './App.css';
import { Layout } from './components';

const App = () => {
  return (
    <Layout>
      <AppRouter />
    </Layout>
  )
};

export default App;
