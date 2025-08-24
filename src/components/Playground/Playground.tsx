import {useAppDispatch,useAppSelector} from "../../app/hooks"
import {setCurrentStep, setSteps} from "./store/slices"
import {useState,useEffect,useRef} from "react";
import Controls  from "./components/Controls";
import {INTERVAL_TIME} from "./constants"
import RandomKeys from "./components/RandomKeys"
import KeyPressed from "./components/KeyPressed";



    const Playground:React.FC=()=>{
    const state=useAppSelector((state)=>state.playground)
    const dispatch = useAppDispatch()

        const refreshIntervalId = useRef<ReturnType<typeof setInterval>|null>(null);

        const [isTimerActive, setIsTimerActive] = useState<boolean>(false)

        useEffect(() => {
            if(isTimerActive) {
                refreshIntervalId.current = setInterval(() => {
                    dispatch(setCurrentStep());
                    dispatch(setSteps())
                }, INTERVAL_TIME)
            }else{
                clearInterval(refreshIntervalId.current as number)

                return()=>{
                    clearInterval(refreshIntervalId.current as number)

                }
            }
        }, [isTimerActive, dispatch]);

    return (
        <div>
            {state.currentStep}
    <Controls
    isTimerActive={isTimerActive}
    setIsTimerActive={setIsTimerActive}

    />
            <RandomKeys  isTimerActive={isTimerActive}/>
    </div>
)
}

    export default Playground;


