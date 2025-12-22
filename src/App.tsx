import { OptionList } from './components/OptionList';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
            Dinner Spinner
          </h1>
          <p className="text-gray-600 text-lg">
            What's for dinner? Let's spin and decide!
          </p>
        </header>

        {/* Main Content */}
        <main>
          <OptionList />
        </main>
      </div>
    </div>
  );
}

export default App;
