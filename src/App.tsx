import { useState } from 'react';
import { TopBar } from './components/layout/TopBar';
import { ContextHeader } from './components/layout/ContextHeader';
import { Workspace } from './components/layout/Workspace';
import { ProofFooter } from './components/layout/ProofFooter';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { Input } from './components/ui/Input';

function App() {
  const [proofItems, setProofItems] = useState([
    { id: 'ui', label: 'UI Built', checked: false },
    { id: 'logic', label: 'Logic Working', checked: false },
    { id: 'test', label: 'Test Passed', checked: false },
    { id: 'deployed', label: 'Deployed', checked: false },
  ]);

  const handleToggleProof = (id: string) => {
    setProofItems(prev => prev.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const PrimaryContent = () => (
    <div style={{ maxWidth: '800px', margin: '0 0' }}>
      <ContextHeader
        title="KodNest Premium Build System"
        description="A calm, intentional, and confident design system for serious B2C products."
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', marginBottom: '16px' }}>UI Components Demo</h2>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666', marginBottom: '12px' }}>Buttons</h3>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Button variant="primary">Primary Action</Button>
                  <Button variant="secondary">Secondary Action</Button>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666', marginBottom: '12px' }}>Inputs</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                  <Input label="Project Name" placeholder="Enter project name..." />
                  <Input label="Email Address" placeholder="name@company.com" />
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', marginBottom: '16px' }}>Design Philosophy</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <Card>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Intentional</h3>
              <p style={{ color: '#555', fontSize: '15px' }}>Every pixel has a purpose. No decorative noise. Focus on the content and the task at hand.</p>
            </Card>
            <Card>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Coherent</h3>
              <p style={{ color: '#555', fontSize: '15px' }}>A unified language across all interactions. Predictable patterns that build trust.</p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );

  const SecondaryPanel = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', marginBottom: '8px' }}>Current Step</h3>
        <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.6' }}>
          Review the component library and ensure all design tokens are correctly implemented. Verify the spacing scale and typography hierarchy.
        </p>
      </div>

      <div>
        <div style={{
          backgroundColor: '#F7F6F3',
          padding: '12px',
          borderRadius: '6px',
          fontSize: '13px',
          fontFamily: 'monospace',
          color: '#333',
          border: '1px solid #E0E0E0',
          marginBottom: '12px'
        }}>
          Verify the "Calm, Intentional" aesthetic. Ensure no gradients or shadows are present.
        </div>
        <Button variant="secondary" style={{ width: '100%', fontSize: '14px', padding: '8px 16px' }}>Copy Prompt</Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Button variant="primary" style={{ width: '100%' }}>Build in Lovable</Button>
        <Button variant="secondary" style={{ width: '100%' }}>It Worked</Button>
        <Button variant="secondary" style={{ width: '100%', borderColor: '#F57F17', color: '#F57F17' }}>Error</Button>
        {/* Note: In a real app we'd have specific variants for Error/Success buttons or use utility classes/overrides */}
      </div>
    </div>
  );

  return (
    <div className="app">
      <TopBar
        projectName="KodNest Design System"
        currentStep={1}
        totalSteps={5}
        status="In Progress"
      />
      <Workspace
        mainContent={<PrimaryContent />}
        sidePanel={<SecondaryPanel />}
      />
      <ProofFooter
        items={proofItems}
        onToggle={handleToggleProof}
      />
    </div>
  );
}

export default App;
