import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Calculator from './CalculatorWeb';
import WeightConverter from './WeightConverterWeb';
import SimpleTextEditor from './SimpleTextEditorWeb';
import PersonalBudgetApp from './PersonalBudgetAppWeb';
import NewsAggregator from './NewsAggregatorWeb';

const Home = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h1>CEN434 Assignment Dashboard</h1>
    <nav style={navStyles.nav}>
      <a style={navStyles.link} href="/calculator" target="_blank" rel="noopener noreferrer">Calculator</a>
      <a style={navStyles.link} href="/weight" target="_blank" rel="noopener noreferrer">Weight</a>
      <a style={navStyles.link} href="/editor" target="_blank" rel="noopener noreferrer">Editor</a>
      <a style={navStyles.link} href="/budget" target="_blank" rel="noopener noreferrer">Budget</a>
      <a style={navStyles.link} href="/news" target="_blank" rel="noopener noreferrer">News</a>
    </nav>
  </div>
);

function App() {
  return (
    <Router>
      <div className="App">
        {/* We removed the <nav> from here so it doesn't show on every page */}
        <main style={{ padding: '20px' }}>
          <Routes>
            {/* 1. This "reads" the Home component, clearing your error */}
            <Route path="/" element={<Home />} />
            
            {/* 2. These routes will now load their components WITHOUT the nav bar */}
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/weight" element={<WeightConverter />} />
            <Route path="/editor" element={<SimpleTextEditor />} />
            <Route path="/budget" element={<PersonalBudgetApp />} />
            <Route path="/news" element={<NewsAggregator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const navStyles = {
  nav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    padding: '20px',
    backgroundColor: '#1a4d2e',
    marginBottom: '20px'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold'
  }
};

export default App;