// Hero.jsx
// This component displays the hero section with headline and CTA

//Import the css file for Hero styles

import './Hero.css'

//create Hero component
function Hero() {
    return (
        //section is a semantic HTML tag for a distinct section
        <section className="hero">
            {/* Main headline */}
            <h1>Connect Through Your Taste</h1>

            {/*Subtext description*/}
            <p>
                Discover others who share your taste in food, music,
                fashion and more and explore beyond your horizon.
            </p>

            {/* Call-to-action button*/}
            <button className="hero-button">Share your Taste</button>

        </section>
    )
}

//Export so App.jsx can use this component
export default Hero