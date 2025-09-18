
import React, { useState, useCallback } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { AppConcept, UserInputs } from './types';
import { generateAppConcept } from './services/geminiService';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<UserInputs>({
    businessType: '',
    customerProblem: '',
    businessGoal: '',
  });
  const [appConcept, setAppConcept] = useState<AppConcept | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    if (!inputs.businessType || !inputs.customerProblem || !inputs.businessGoal) {
      setError('Please fill out all fields.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAppConcept(null);

    try {
      const concept = await generateAppConcept(inputs);
      setAppConcept(concept);
    } catch (err) {
      console.error(err);
      setError('Failed to generate app concept. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [inputs]);

  return (
    <div className="min-h-screen bg-base-100 font-sans antialiased">
      <main className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
        <header className="text-center mb-12">
            <div className="inline-flex items-center justify-center bg-base-200 p-4 rounded-full mb-4">
                <SparklesIcon className="w-10 h-10 text-brand-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">
                AI App Concept Generator
            </h1>
            <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                Turn your business idea into a fully-formed mobile app strategy. Just describe your business, and our AI-powered UX strategist will do the rest.
            </p>
        </header>

        <section className="bg-base-200 rounded-xl p-6 md:p-8 shadow-2xl border border-base-300">
            <InputForm
                inputs={inputs}
                onInputChange={handleInputChange}
                onSubmit={handleSubmit}
                isLoading={isLoading}
            />
        </section>

        {isLoading && (
            <div className="mt-12 flex flex-col items-center justify-center">
                <LoadingSpinner />
                <p className="mt-4 text-brand-light animate-pulse">Designing your app concept...</p>
            </div>
        )}

        {error && (
            <div className="mt-12 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                <p className="font-bold">An Error Occurred</p>
                <p className="text-sm">{error}</p>
            </div>
        )}

        {appConcept && !isLoading && (
            <section className="mt-12">
                <ResultDisplay concept={appConcept} />
            </section>
        )}

        <footer className="text-center mt-16 text-gray-500 text-sm">
            <p>Powered by Gemini API</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
