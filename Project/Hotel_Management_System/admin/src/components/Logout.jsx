import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        // Clear all stored data from browser storage
        localStorage.clear();
        sessionStorage.clear();
        
        // Redirect the user to the login page
        navigate("/login");
    }, [navigate]); // navigate is included in the dependency array although it's stable

    // The component doesn't render anything visually, it only performs an action
    return null;
}

export default Logout;