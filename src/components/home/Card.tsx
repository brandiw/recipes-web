function Card() {
    const info = {
        title: "Sample Card Title",
        subtitle: "Sample Card Subtitle"
    };

    return (
        <>
        <div className="card-container">
            <div className="card">
                <h3>{info.title}</h3>
                <h4>{info.subtitle}</h4>
            </div>
            <div className="card">
                <h3>{info.title}</h3>
                <h4>{info.subtitle}</h4>
            </div>
            <div className="card">
                <h3>{info.title}</h3>
                <h4>{info.subtitle}</h4>
            </div>
        </div>
        </>
    )
}

export default Card;