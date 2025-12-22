import { useState } from 'react';
import type { DinnerOption } from './types';
import { OptionList } from './components/OptionList';
import { DinnerWheel } from './components/DinnerWheel';
import { ResultModal } from './components/ResultModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { STORAGE_KEYS, validateOptionsArray } from './utils/storage';
import './App.css';

function App() {
  // Manage options at app level for sharing between components
  const [options, setOptions, storageError] = useLocalStorage<DinnerOption[]>(
    STORAGE_KEYS.DINNER_OPTIONS,
    []
  );

  // Sanitize options to ensure data integrity
  const sanitizedOptions = validateOptionsArray(options);

  // Track wheel spinning state to disable OptionList during spin
  const [isSpinning, setIsSpinning] = useState(false);

  // Modal state management (T061)
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<DinnerOption | null>(null);

  // Handle spin complete (T061)
  const handleSpinComplete = (winner: DinnerOption) => {
    setIsSpinning(false);
    setSelectedOption(winner);
    setShowResult(true);
  };

  // Handle spin start
  const handleSpinStart = () => {
    setIsSpinning(true);
  };

  // Close modal handler (T062)
  const handleCloseModal = () => {
    setShowResult(false);
  };

  // Spin again handler (T063)
  const handleSpinAgain = () => {
    setShowResult(false);
    // User can click the spin button again for another spin
  };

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
        <main className="grid md:grid-cols-2 gap-8">
          {/* Left column: Dinner options list */}
          <div>
            <OptionList
              options={sanitizedOptions}
              setOptions={setOptions}
              storageError={storageError}
              isSpinning={isSpinning}
            />
          </div>

          {/* Right column: Spinning wheel */}
          <div className="flex items-start">
            <DinnerWheel
              options={sanitizedOptions}
              onSpinStart={handleSpinStart}
              onSpinComplete={handleSpinComplete}
            />
          </div>
        </main>

        {/* Result Modal (T059) */}
        <ResultModal
          isOpen={showResult}
          selectedOption={selectedOption}
          onClose={handleCloseModal}
          onSpinAgain={handleSpinAgain}
        />
      </div>
    </div>
  );
}

export default App;
