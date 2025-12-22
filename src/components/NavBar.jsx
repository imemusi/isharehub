// this component displays the navigation bar at the top of the page

import './NavBar.css'

//create the Navbar component
function NavBar() {
    //return the JSX to display
    return (
        //nav is a semantic HTML tag for navigation
        <nav className="navbar">
            { /* Logo / Brand name */}
            <div className="logo">isharemytaste</div>

            {/* Navigation links */}
            {/* In JSX, comments inside the return must use /*{/* syntax */}
            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#">Popular</a></li>
                <li><a href="#">Create Profile</a></li>
            </ul>

            {/* Call-to-action button */}
            <button className="cta-button">share your taste</button>

            
        </nav>
    )
}

//Export so App.jsx can import and use this component
export default NavBar