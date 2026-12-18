"use client"
import { useActionState } from "react"
import loginAction from "./action"
const initialState = {
    username: "",
    password: "",
    errors: undefined
}

export default function LoginForm(){
    const [state,formAction,isPending] = useActionState(loginAction, initialState)

    console.log(state);
    

    return(
        <form action={formAction}>
            <div className="formgroup">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" id="username" placeholder="Username" defaultValue={state.username}/>
                {state.errors?.username && (<p>{state.errors.username}</p>)}
            </div>
            <div className="formgroup">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Password" defaultValue={state.password}/>
                {state.errors?.password && (<p>{state.errors.password}</p>)}
                {state.errors?.formError && (<p>{state.errors.formError}</p>)}
            </div>
            <button type="submit">Log ind</button>
        </form>
    )
}