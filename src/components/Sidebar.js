import { useSelector } from "react-redux";
import MenuItem from "./MenuItem";

const Sidebar = () => {

  const isMenuOpen = useSelector((appStore) => appStore.app.isMenuOpen);
  const defaultList = [ {name: "Home", path: "/"}, {name: "Shorts", path: "/"}, {name: "Videos", path: "/"}, {name: "Live", path: "/"} ];

  const subscriptionsList = [ {name: "Firstpost", path: "/"}, {name: "Hindustan Times", path: "/"}, {name: "Indian Defence Updates", path: "/"}, {name: "Tata Motors Cars", path: "/"}, {name: "Akshay Saini", path: "/"} ];
  const exploreList = [ {name: "Music", path: "/"}, {name: "Movies & TV", path: "/"}, {name: "Gaming", path: "/"}, {name: "Sports", path: "/"}, {name: "News", path: "/"} ];

  if (!isMenuOpen) return null;

  return (
    <div className='p-5 shadow-lg w-48'>
        <MenuItem title={"Default"} items={defaultList}/>
        <MenuItem title={"Subscriptions"} items={subscriptionsList}/>
        <MenuItem title={"Explore"} items={exploreList}/>
    </div>
  )
}

export default Sidebar