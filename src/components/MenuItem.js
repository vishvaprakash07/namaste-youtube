import { Link } from "react-router-dom";

const MenuItem = (props) => {

    const { title, items } = props;
    return (
        <div className="mt-3">
            <h3 className="font-bold">{title}</h3>
            <ul>
                {items.map((item) => (
                    <li className="py-1 px-2 hover:cursor-pointer hover:bg-slate-300" key={item.name}><Link to={item.path}>{item.name}</Link></li>
                ))}
            </ul>
        </div>
    );
};

export default MenuItem;