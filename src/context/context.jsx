import { createContext } from "react";
import GeminiPractice from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const onSent = async (prompt) =>{
      await  GeminiPractice(prompt)

    }

    onSent("what is reactjs")
    const contextValue ={


    }

    return (
        <Context.Provider value ={ContestProvider.value}>
            {props.children}
        </Context.Provider>
    )

}


export default ContextProvider ;



