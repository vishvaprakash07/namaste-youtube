import { USER_ICON } from "../utils/constants";

const Comment = ({data}) => {
  const { name, text } = data;
  return (
    <div className="p-2 my-2 bg-gray-100 flex rounded-lg">
        <img className="h-12 w-12" alt="user-icon" src={USER_ICON} />
        <div className="px-3">
            <h3 className="font-bold">{name}</h3>
            <p>{text}</p>
        </div>
    </div>
  )
};

export default Comment;