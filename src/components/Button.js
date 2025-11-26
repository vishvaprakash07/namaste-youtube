const Button = ({name}) => {
    return (
        <div>
            <button className="px-3 py-2 m-2 bg-gray-100 text-sm rounded-lg font-bold">{name}</button>
        </div>
    );
};

export default Button;