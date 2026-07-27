import React, { createContext, useContext, useState } from 'react';

const defaultProfile = {
  name: 'Nova Rova',
  index: '12345678',
  programme: 'Computer Science',
  level: '200',
  bio: 'A dedicated undergraduate learner who loves campus life.',
};

const ProfileContext = createContext({
  profile: defaultProfile,
  updateProfile: (nextValues: Partial<typeof defaultProfile>) => {},
});

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState(defaultProfile);

  function updateProfile(nextValues: Partial<typeof defaultProfile>) {
    setProfile((current) => ({ ...current, ...nextValues }));
  }

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
}
