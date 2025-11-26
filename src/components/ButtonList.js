import Button from "./Button";

const ButtonList = () => {

  const list = ["All", "Music", "Sports", "Gaming", "News", "Movies", "Live", "Cricket", "Learning", "Spotlight"];
  return (
    <div className="flex">{list.map((item) => <Button key={item} name={item} />)}</div>
  )
}

export default ButtonList