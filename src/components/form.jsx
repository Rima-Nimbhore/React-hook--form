
import { useForm } from "react-hook-form";//Importing useForm hook from React Hook Form
import "../style/form.css"; //Importing CSS file for styling your form


//Create Function Component
function UserForm() //Creating a React functional component named UserForm
{

    //Initialize useForm Hook
    const {
        register, //register → connects input fields to React Hook Form
        handleSubmit, //handleSubmit → handles form submission
        formState :{errors}, //errors → stores validation errors
        reset  //reset → clears form after submission
    } = useForm(); //

    //Form Submit Function
    const onSubmit = (data) => //Function that runs when form is submitted
    {
        console.log("submited data", data); //Prints all form data in console
        console.log("submited data", data.email); //Prints only email field
        
        alert("form submitted successfully");  //Shows popup message
        reset();  //Clears all input fields after submit
    };

    //Return JSX (UI)
    return(
        <form onSubmit={handleSubmit(onSubmit)}> {/*handleSubmit(onSubmit) ensures: validation runs first if it valid then onSubmit executes*/}
            <h2>Register</h2> 

{/*Username Field*/}
            <input 
            placeholder = "username"
            {...register("username", {required:"username is required"})}
            /> {/*register("username") connects it to form ,Validation:Required field*/}
            {errors.username && <p>{errors.username.message}</p>}  {/*If error exists → show error message/*}

{/*Email Field */}
            <input
            placeholder = "email"
            {...register("email", 
            { required:"email is required" ,
             pattern:{ value : /\S+@\S+\.\S+/ , message :"invalid email"}  
            })}
            />
            {errors.email && <p>{errors.email.message}</p>} 

{/*password field*/}
            <input
            placeholder ="password"
            {...register ("password" ,
            {required:"Password is required",
            minLength:{value:6, 
                message:"minimum 6 digit enter"
            }

            } )}
            />
            {errors.password && <p> {errors.password.message}</p>}

{/* phone no field*/}
            <input 
            placeholder="phoneNo"
            {...register("phoneNo" ,
                {required:"Phone number is Compulsory",
                    pattern:{value: /^\d{10}$/ ,message:"phoneNo must be 10 digit"}
                }

            )}
            />
            {errors.phoneNo && <p>{errors.phoneNo.message}</p>} {/* error*/}


{/*gender field */}
            <select {...register("gender", { required: "Select gender" })}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            </select>
            
            {errors.gender && <p>{errors.gender.message}</p>} {/* Show error if not selected*/}

{/*Birthdate field */}
            <input
            placeholder="enter your birthdate"
            type = "date"
            {...register("birthdate", 
                {required :"select your Birthdate"
            }
             )}
             />
             {errors.birthdate && <p>{errors.birthdate.message}</p>}


             <button type ="submit">Submit</button> {/* When clicked: -Runs validation, -Calls onSubmit*/}

        </form>


    );
}
 
export default UserForm;


































    