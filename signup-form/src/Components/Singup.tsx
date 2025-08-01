import { useReducer } from 'react';
import { reducer, initialState } from '../Hook/Reducer';
import AddUser, { checkUserExists } from './AddUser';
import { Link, useNavigate } from 'react-router-dom';

const Signup: React.FC = () => {
    const navigate = useNavigate();
    const [state, dispatch] = useReducer(reducer, initialState);

    const validateField = (name: string, value: string) => {
        let error = "";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$]).{8,}$/;

        switch (name) {
            case 'email':
                if (!emailPattern.test(value)) {
                    error = "Please enter a valid email address.";
                }
                break;
            case 'password':
                if (!passwordPattern.test(value)) {
                    error = "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one special character (!@#$).";
                }
                break;
            default:
                break;
        }

        dispatch({ type: 'VALIDATE_FIELD', payload: { field: name, error } });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        dispatch({
            type: 'SET_FIELD_VALUES',
            payload: {
                field: name,
                value: value,
                error: "",
                
            }
        });

        validateField(name, value);
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        const exists = await checkUserExists(state.formData.email);
        if (exists) {
            alert("User already exists. Please login.");
        } else {
            const newUser = {
                id: crypto.randomUUID(),
                firstName: state.formData.firstName,
                lastName: state.formData.lastName,
                email: state.formData.email,
                password: state.formData.password,
                gender: state.formData.gender
            };
            await AddUser(newUser);
            alert('Signup successful! You can now login.');
            navigate('/login');
        }
    };

    return (
        <div className="container mt-5">
            <p className="text-center fs-4 fw-bold">Welcome to the site</p>
            <div className="card mx-auto" style={{ maxWidth: '600px' }}>
                <div className="card-body">
                    <h5 className="card-title text-center mb-4">Sign Up</h5>
                    <form onSubmit={handleSignup}>
                        <div className="row mb-3">
                            <div className="col">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="First name"
                                    name="firstName"
                                    value={state.formData.firstName}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="col">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Last name"
                                    name="lastName"
                                    value={state.formData.lastName}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                name="email"
                                value={state.formData.email}
                                onChange={handleInputChange}
                            />
                            {state.fieldError.email && <div className="text-danger">{state.fieldError.email}</div>}
                        </div>

                        <div className="mb-3">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Password"
                                name="password"
                                value={state.formData.password}
                                onChange={handleInputChange}
                            />
                            {state.fieldError.password && <div className="text-danger">{state.fieldError.password}</div>}
                        </div>

                        <div className="mb-3">
                            <select
                                className="form-select"
                                name="gender"
                                value={state.formData.gender}
                                onChange={handleInputChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary w-100">Sign Up</button>
                    </form>
                </div>
                <div className="card-footer text-center">
                    <small>If already registered, please <Link to="/login">Login</Link></small>
                </div>
            </div>
        </div>
    );
};

export default Signup;
