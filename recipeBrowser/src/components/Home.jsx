import { useEffect } from "react"
import {useLocation, useNavigate} from "react-router"
import Search from "./Search";
import Navbar from "./Navbar";
import SurpriseButton from "./SurpriseButton";
import DailyPick from "./DailyPick";
import Recipes from "./Recipes";

function Home() {
    const { state } = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        if (state?.scrollTo) {
            document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: "smooth" })
            navigate("/", { replace: true, state: null }) // clear the message
        }
    }, [state, navigate])

    return (
        <div className="App">
            <Navbar />

            <h1 className="display mt-10">What's in your pantry?</h1>
            
            <Search/>
            <DailyPick/>
            <Recipes id="recipes" />

            <div className="fixed bottom-6 right-6">
                <SurpriseButton/>
            </div>      
        </div> 

    )
}

export default Home