import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateAsbestosCost } from './logic/asbestosCalculations';
import type { AsbestosInput } from './logic/asbestosCalculations';

function App() {
  const [values, setValues] = useState<AsbestosInput>({
    asbestosLocation: 'popcorn-ceiling',
    areaSize: 'medium',
    propertyType: 'single-family',
    testingRequired: true,
    accessibility: 'easy',
    urgency: 'standard'
  });

  const handleChange = (field: keyof AsbestosInput, value: string | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateAsbestosCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} areaSize={values.areaSize} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
