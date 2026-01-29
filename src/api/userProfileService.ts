import { useQuery } from "@tanstack/react-query";

interface UserProfile {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
}

const fetchUserProfile = async (userId: string): Promise<UserProfile> => {
    const response = await fetch(`http://localhost:3000/api/users/${userId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch user profile');
    }
    const data: UserProfile = await response.json();
    return data;
}

export const useUserProfileQuery = (userId: string) => {
    return useQuery<UserProfile, Error>({
        queryKey: ['userProfile', userId],
        queryFn: () => fetchUserProfile(userId),
        enabled: !!userId, // Only run the query if userId is provided
    });
}