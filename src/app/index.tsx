import { useAuth } from "../context/authcontext";
import AppRouter from "./AppRouter";
import AuthRouter from "./AuthRouter";


export default function App() {
    const { user } = useAuth();
    


    return  user ? <AppRouter/> : <AuthRouter/>
     
    
}