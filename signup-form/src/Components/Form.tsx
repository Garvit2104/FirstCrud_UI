import { initialState, reducer } from "../Hook/Reducer";
import {ChangeEvent, useReducer } from "react";
import  { checkUserExists } from "./AddUser";
import { useNavigate } from "react-router-dom";
export default function Form(){
    const navigate = useNavigate();
    const[state, dispatch] = useReducer(reducer, initialState);

    const validateField = (name : string, value : string)=>{
        let error = "";
        const emailPattern = /\S+@\S+\.\S+/;
        const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$]).{8,}$/;
        switch(name){
            case 'email':
                if(!emailPattern.test(value)){
                        error = "Please enter a valid email address."
                }
                break;
            case 'password':
                if(!passwordPattern.test(value)){
                    error = "Please enter a valid email. It must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one special character from !@#$."
                }
                break;
            default:
                break;
        }
        dispatch({type : 'VALIDATE_FIELD', payload : {field : name, error}})
    }

    const handleInputChange = (event : ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{
        const {name, value} = event.target;
        dispatch({type : 'SET_FIELD_VALUES',
            payload : {
                field: name,
                value: value,
                error: ""
                },

        });
        validateField(name, value);
    };
    const handleSubmit = async (event : React.FormEvent) =>{
        event.preventDefault();
       
    const exists = await checkUserExists(state.formData.email);        
    if (!exists) {
        alert("User not registered. Please sign up first.");
        navigate('/');
    } else {
    alert("Login successful!");
    window.location.href = "http://localhost:3001/formData"; 

}
    }
    return(
        <div className="container mt-5">
    <p className="text-center fs-4 fw-bold">Welcome to the site</p>
    <div className="card mx-auto" style={{ maxWidth: '400px' }}>
        <div className="card-body">
            <h5 className="card-title text-center mb-4">Login</h5>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={state.formData.email} name="email" onChange={handleInputChange} />
                    {state.fieldError.email && <div className="text-danger">{state.fieldError.email}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" value={state.formData.password} name="password" onChange={handleInputChange} />
                    {state.fieldError.password && <div className="text-danger">{state.fieldError.password}</div>}
                </div>
                <button type="submit" className="btn btn-success w-100">Log In</button>
            </form>
        </div>
    </div>
</div>

    )

}



 // const newUser = {
        //     id : crypto.randomUUID(),
        //     email : state.formData.email,
        //     password: state.formData.password,
        // };

        // try{
        //     const response = await AddUser(newUser);
        //     console.log("User added:", response);
        //     dispatch({type : "SUBMIT_FORM"});
        // }
        // catch(error){
        //     console.log("Error adding user:", error)
        // }
