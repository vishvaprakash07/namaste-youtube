import { HAMBURGER_MENU_ICON, YOUTUBE_LOGO, USER_ICON, YOUTUBE_SEARCH_API } from "../utils/constants";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useState, useEffect } from "react";
import { cacheResults } from "../utils/searchSlice";
import { appRouter } from "../App";

const Head = () => {
  
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchCache = useSelector((store) => store.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      if(searchCache[searchQuery]){
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const json = await data.json();
    console.log(json[1]);
    setSuggestions(json[1]);
    dispatch(cacheResults({
      [searchQuery]: json[1]
    }));
  }


  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  }  

  const handleLogoClick = () => {
    appRouter.navigate("/");
  }

  const handleSearch = async () => {
    // console.log("Searching for ", searchQuery);
    // const response = await fetch(`https://developers.google.com/apis-explorer/#p/youtube/v3/youtube.search.list?part=snippet&order=viewCount&q=${searchQuery}&type=video&videoDefinition=high`);
    // console.log(response);
    // appRouter.navigate("/results?search_query=" + searchQuery);
  }

  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg">
        <div className="flex col-span-1">
            <img onClick={toggleMenuHandler} className="h-8 mx-2 cursor-pointer" src={HAMBURGER_MENU_ICON} alt="menu" />
            <img className="h-8 hover:cursor-pointer" onClick={handleLogoClick} src={YOUTUBE_LOGO} alt="youtube-logo" />
        </div>
        <div className="col-span-10 px-14">
            <div>
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} 
                className="w-1/2 border px-5 p-2 rounded-l-full border-gray-400" type="text" 
                placeholder="Search" 
                onFocus={(e) => setShowSuggestions(true)}
                onBlur={(e) => setShowSuggestions(false)}
                />
              <button onClick={handleSearch} className="bg-gray-400 border border-gray-400 py-2 px-5 rounded-r-full">🔍</button>
            </div>
        
            {(showSuggestions && suggestions.length > 0) && <div className="absolute py-2 px-5 w-[37rem] shadow-lg rounded-lg border border-gray-100 bg-white text-sm">
              <ul>
                {suggestions.map((s) => (
                  <li key={s} className="py-2 shadow-sm hover:cursor-default hover:bg-gray-100">🔍 {s}</li>
                ))}
              </ul>
            </div>}
        </div>
        <div className="col-span-1">
            <img className="h-8" src={USER_ICON} alt="user" />
        </div>
    </div>
  )
}

export default Head