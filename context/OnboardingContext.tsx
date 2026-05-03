import React, { createContext, useContext, useState, ReactNode } from 'react';

export type OnboardingData = {
  name: string;
  age: string;
  height: string;
  weight: string;
  goalWeight: string;
  fitnessGoal: string;
  experienceLevel: string;
  workoutFrequency: string;
  equipmentAccess: string;
};

type OnboardingContextType = {
  onboardingData: OnboardingData;
  updateOnboardingData: (newData: Partial<OnboardingData>) => void;
  resetOnboardingData: () => void;
};

const initialData: OnboardingData = {
  name: '',
  age: '',
  height: '',
  weight: '',
  goalWeight: '',
  fitnessGoal: '',
  experienceLevel: '',
  workoutFrequency: '',
  equipmentAccess: '',
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [onboardingData, setOnboardingData] = useState<OnboardingData>(initialData);

  const updateOnboardingData = (newData: Partial<OnboardingData>) => {
    setOnboardingData((prev) => ({ ...prev, ...newData }));
  };

  const resetOnboardingData = () => {
    setOnboardingData(initialData);
  };

  return (
    <OnboardingContext.Provider value={{ onboardingData, updateOnboardingData, resetOnboardingData }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
