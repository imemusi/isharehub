// This component displays the footer at the bottom of the page

import './Footer.css'

// create the Footer component
function Footer() {
    return (
        // footer is a semantic HTML tag for page footer
        <footer className="footer">

            {/* About section*/}
            <div className="footer-about">
                <h4>About:</h4>
                <p>
                    This is a social connection platform. Northwestern college kids
                    meet here to share their tastes in food, music, fashion and hobbies
                    and make friends.
                </p>
            </div>

            {/* Links section */}
            <div className="footer-links">
                <p>© 2025 isharemytaste</p>
                <a href="#">contact</a>
                <a href="#">contact</a>
                <a href="#">Terms</a>
            </div>
        </footer>
    )

}

// export so App.jsx can use this component
export default Footer