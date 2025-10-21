import './IntroReact.css'

const IntroReact = () => {
    const name = 'Frank';
    const age = 23;
    const isStudent = true;
    const hobbies = ['Coding', 'Gaming', 'Running'];


    return (
        <div className="newClass">
            <h1>Intro to React</h1>

            <h1>Hello, {name}</h1>
            <p>I am {age} years old</p>
            {isStudent && <p>You are a student</p>}

            <h3>Your hobbies</h3>
            <ul>
                {hobbies.map((hobby, index) => (
                    <li key={index}>{hobby}</li>
                ))}
            </ul>

            <div style={{color: 'blue', fontSize: '18px', backgroundColor: 'green'}}>
                This text is styles with inline style
            </div>


        </div>
    )
}

export default IntroReact;