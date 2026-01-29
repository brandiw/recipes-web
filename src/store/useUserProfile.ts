import { create } from 'zustand';

interface UserProfile {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

interface UserProfileStore {
    isLoggedIn: boolean;
    profile: UserProfile | null;
    setProfile: (newProfile: UserProfile) => void;
    clearProfile: () => void;
}

const useUserProfile = create<UserProfileStore>()((set) => ({
  isLoggedIn: false,
  profile: null,
  setProfile: (newProfile: UserProfile) => set({ profile: newProfile, isLoggedIn: true }),
  clearProfile: () => set({ profile: null, isLoggedIn: false }),
}));

export default useUserProfile;