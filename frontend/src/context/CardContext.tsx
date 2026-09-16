import React, {useState, createContext, useContext, useEffect} from "react";

interface dataCard {
    author_id: number,
    card_balance: string,
    card_id: number,
    card_identification: string,
    card_name: string,
    card_number: string,
    created_at: string,
    status: string,
    updated_at: string
}

type CardContextType = {
    card: dataCard,
    addToCard:(card: dataCard)=>void
}

type CardProviderProps = {
    children: React.ReactNode
}

const CardContext = createContext<CardContextType | undefined>(undefined)

export const CardProvider = ({children}: CardProviderProps)=>{
    const [card, setCard] = useState<dataCard>({
        author_id: 0,
        card_balance: "",
        card_id: 0,
        card_identification: "",
        card_name: "",
        card_number: "",
        created_at: "",
        status: "",
        updated_at: ""
    })

    useEffect(()=>{
        const savedCard = localStorage.getItem("card")

        if(savedCard){
            setCard(JSON.parse(savedCard))
        }
    }, [])


     useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(card));
      }, [card]);

      const addToCard = (card:dataCard):void=>{
        setCard(card)
      }

      return(
        <CardContext.Provider value={{card, addToCard}}>
            {children}
        </CardContext.Provider>
      )


}

export const useCard = ()=>{
    const context = useContext(CardContext)

    if(!context){
        throw new Error(`useCard must be used within CardProvider`)
    }
    return context
}

