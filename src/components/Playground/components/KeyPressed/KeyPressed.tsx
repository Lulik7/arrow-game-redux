import {useEffect} from "react";
import {MAP_ARROW_CODES} from "../../constants.ts";


export interface IKeyPressedProps{
    isTimerActive:boolean
}

const KeyPressed: React.FC<IKeyPressedProps> =(props)=> {
    const{isTimerActive}=props


    const handleKeyDown = (e: KeyboardEvent) => {

    const a=MAP_ARROW_CODES.hasOwnProperty(e.key)

        console.log(a)
    }

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown)
       return () => {
          window.removeEventListener('keydown',handleKeyDown)
       }

    })
    return <div>KeyPressed</div>

};
export default KeyPressed;