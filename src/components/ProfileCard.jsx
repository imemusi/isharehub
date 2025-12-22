//This component displays a single profile card
// It recieves data through "props" - like passing arguments to a function

//import the css file for profilecard styles

import './ProfileCard.css'

// { }-destructuring
// it extracts the props passed to this component

function ProfileCard({name, username, grade, hometown, funFact, tags, image}){
    return (
        //article is semantic HTML for self-contained content
        <article className="profile-card">

            {/* Card header with image and about me*/}
            <div className="card-header">
                
                {/* Profile picture - Uses the image prop */}
                <img 
                    src={image}
                    alt={`Profile picture of ${name}`}
                    className="profile-pic"
                />
                
                {/* About me section */}
                <div className="about-me">
                    <p><strong>About me:</strong></p>
                    <p>grade: {grade}</p>
                    <p>Hometown: {hometown}</p>
                    <p>Fun fact: {funFact}</p>

                </div>
                
            </div>

            {/* Username */}
            <h3 className="username">{username}</h3>

            {/* Taste tags - map() loops through the tags array */}
            <div className="taste-tags">
                {tags.map((tag, index) =>(
                    <span key={index} className="tag">{tag}</span> 
                ))}
            </div>

            {/*Connect button */}
            <button className="connect-button">CONNECT</button>
        </article>
    )

}
    //export so other files can use this component
    export default ProfileCard