import { create } from 'zustand';

interface UserProfile {
    firstName: string;
    lastName: string;
    email: string;
    // avatarUrl?: string;
}

interface UserProfileStore {
    profile: UserProfile | null;
    setProfile: (newProfile: UserProfile) => void;
    clearProfile: () => void;
}

const useUserProfile = create<UserProfileStore>()((set) => ({
  profile: null,
  setProfile: (newProfile: UserProfile) => set({ profile: newProfile }),
  clearProfile: () => set({ profile: null }),
}));

export default useUserProfile;