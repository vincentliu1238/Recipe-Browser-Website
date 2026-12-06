import Search from "./Search";
import Navbar from "./Navbar";
import SurpriseButton from "./SurpriseButton";
import DailyPick from "./DailyPick";
import Recipes from "./Recipes";

function Home() {
    return (
        <div className="App">
            <Navbar />

            <h1 className="display mt-10">What's in your pantry?</h1>
            
            <Search/>
            <DailyPick/>
            <Recipes/>

            <div className="fixed bottom-6 left-1/2 -translate-x-1/2">
                <SurpriseButton/>
            </div>      
        </div> 

    )
}

export default Home