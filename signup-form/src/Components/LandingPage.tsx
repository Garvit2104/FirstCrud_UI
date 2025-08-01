
import { useNavigate } from 'react-router-dom';

export default function LandingPage(){
    const navigate = useNavigate();
    return(
        <div>
            <h1> Welcome to the Site</h1>
            <p> Are you already register?</p>
            <button onClick={()=>navigate('/login')}>Yes, Login</button>
            <button onClick={()=>navigate('/signup')}>No, Sign Up</button>
        </div>

    )
}