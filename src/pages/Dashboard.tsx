import useUserProfile from "../store/useUserProfile";
import Header from "../components/header/Header";
import "../App.css"

function Dashboard() {
    const { profile } = useUserProfile();
    if (!profile) {
        return (
            <>
                <Header />
                <h1>Loading...</h1>
            </>
        )
    }
    else {
        return (
            <>
                <Header />
                <h1>{profile.firstName} {profile.lastName} - Dashboard</h1>
                <h2>Welcome to your dashboard!</h2>
            </>
        )
    }
}

export default Dashboard;