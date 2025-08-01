export default async function AddUser(newUser : {
    id : string;
    email : string;
    password: string
}){
    const response = await fetch("http://localhost:3001/formData", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
    });
    if(!response.ok){
        throw new Error("Failed to add user");
    }
    return await response.json();
}


export const checkUserExists = async ( email : string) => {
    const response = await fetch("http://localhost:3001/formData");
    const users = await response.json();
        return users.some((user: { email: string }) => user.email === email);

  };
  
    
