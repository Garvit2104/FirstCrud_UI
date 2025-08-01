
export type FormData = {
    firstName: string;
    lastName: string;
    email : string,
    password : string;
    gender:string;
};
export type State = {
    form : FormData[];
    formData : FormData;
    fieldError :{
        email?: string,
        password?: string
    };
}
export const initialState : State = {
    form : [],
    formData : {
        firstName: '',
        lastName: '',
        email : '',
        password : '',
        gender: ''
    },
    fieldError :{
        email: '',
        password: ''
    }
}
type ACTION = 
 | {type : 'SUBMIT_FORM'}
 | {type : 'SET_FIELD_VALUES', payload : {
     value: string; field : string, error : string;
    }}
 | {type : 'VALIDATE_FIELD'; payload : {field : string, error : string}}

 

export const reducer = (state : State, action  : ACTION):State=>{
switch(action.type){
    case 'SET_FIELD_VALUES':
        return {
            ...state,
            formData : {
                ...state.formData,
                [action.payload.field]: action.payload.value
                                  
            
            }
        };
    case 'VALIDATE_FIELD':
        return {
            ...state,
            fieldError:{
                ...state.fieldError, [action.payload.field] : action.payload.error
            }
        };
    case 'SUBMIT_FORM':
        return{
            ...state
            
        }
    default:
        return state;
}
}