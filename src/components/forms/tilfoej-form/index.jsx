import { useActionState } from "react";
import {tilfoejAction} from "./action"

const initialState = {
    values:{
        name:"",
        description:"",
        age: undefined,
        assetId: undefined
    },
    errors: undefined
}

export default function TilfoejForm(){

    const [state, formAction, isPending] = useActionState(tilfoejAction,initialState)
    return (
        <form action={formAction} className="form">
            <div className="formgroup">
                <label htmlFor="name">Navn:</label>
                <input type="text" name="name" id="name" defaultValue={state.values.name} />
                {state.errors?.name && <p className="error">{state.errors.name}</p>}
            </div>
            <div className="formgroup">
                <label htmlFor="description">Beskrivelse:</label>
                <textarea type="text" name="description" id="description" defaultValue={state.values.description} />
                {state.errors?.description && <p className="error">{state.errors.description}</p>}
            </div>
            <div className="formgroup">
                <label htmlFor="age">Antal dage:</label>
                <input type="number" name="age" id="age" defaultValue={state.values.age ?? ""} />
                {state.errors?.age && <p className="error">{state.errors.age}</p>}
            </div>
            <div className="formgroup">
                <label htmlFor="file">Upload din fil her:</label>
                <input type="file" name="file" id="file" />
                {state.errors?.file && <p className="error">{state.errors.file}</p>}
            </div>
            <button type="submit" disabled={isPending}>{isPending ? "Opretter dyr..." : "Opret dyr"}</button>
        </form>
    )
}