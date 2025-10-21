import './Card.css'

const Card = ({ title, description, image, author }) => {

    return (
        <div className='cardCss'>
            <h1>This is a Card</h1>
            <img src={image} alt={title} />
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>By: {author}</p>
            </div>
        </div>
    )
}

export default Card;