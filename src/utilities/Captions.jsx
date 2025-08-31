const Captions = ({ welcomeMessage, infoData }) => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-black">{welcomeMessage}</h1>
            <p className="mt-5 t-secondary leading-6">{infoData}</p>
        </div>
    );
};

export default Captions;
