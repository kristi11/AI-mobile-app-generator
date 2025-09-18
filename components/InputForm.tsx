
import React from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { UserInputs } from '../types';

interface InputFormProps {
  inputs: UserInputs;
  onInputChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: FormEvent) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ inputs, onInputChange, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="businessType" className="block text-sm font-medium text-brand-light mb-2">
          Type of Business
        </label>
        <input
          type="text"
          id="businessType"
          name="businessType"
          value={inputs.businessType}
          onChange={onInputChange}
          placeholder="e.g., Local coffee shop, freelance graphic designer"
          className="w-full bg-base-300 text-base-content rounded-md border-base-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 ease-in-out px-4 py-2"
          required
        />
      </div>
      <div>
        <label htmlFor="customerProblem" className="block text-sm font-medium text-brand-light mb-2">
          Customer Problem to Solve
        </label>
        <textarea
          id="customerProblem"
          name="customerProblem"
          value={inputs.customerProblem}
          onChange={onInputChange}
          rows={3}
          placeholder="e.g., Long wait times, difficulty scheduling appointments"
          className="w-full bg-base-300 text-base-content rounded-md border-base-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 ease-in-out px-4 py-2"
          required
        ></textarea>
      </div>
      <div>
        <label htmlFor="businessGoal" className="block text-sm font-medium text-brand-light mb-2">
          Primary Business Goal
        </label>
        <textarea
          id="businessGoal"
          name="businessGoal"
          value={inputs.businessGoal}
          onChange={onInputChange}
          rows={3}
          placeholder="e.g., Increase customer loyalty, improve efficiency"
          className="w-full bg-base-300 text-base-content rounded-md border-base-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 ease-in-out px-4 py-2"
          required
        ></textarea>
      </div>
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary disabled:bg-base-300 disabled:cursor-not-allowed transition duration-150 ease-in-out"
        >
          {isLoading ? 'Generating...' : 'Generate App Concept'}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
