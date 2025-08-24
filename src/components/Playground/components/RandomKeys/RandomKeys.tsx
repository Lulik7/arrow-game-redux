// import styles from "./RandomKeys.module.css"
import {useAppSelector} from "../../../../app/hooks";
import {MAP_ARROW_CODES} from "../../constants.ts";
import type {IMapArrowCodes} from "../../types.ts";
import {setSteps} from "../../store/slices.ts";
import type { Key } from "react";


export interface IRandomKeysProps {
    isTimerActive: boolean;
}

const RandomKeys: React.FC<IRandomKeysProps> = (props) => {
    // const{isTimerActive}=props

    const state = useAppSelector((state: any) => state.playground);


    return (
        <div>
            {state.steps.map((element: { currentValue: string; }, index: Key | null | undefined)=>(
                <span key={index}>{MAP_ARROW_CODES[element.currentValue as keyof IMapArrowCodes]}</span>
            ))}
        </div>
    );
};

export default RandomKeys ;