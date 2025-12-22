// This component displays the grid of profile cards
// Uses the ProfilCard compnent multiple times with different data

//With useState for filtering
import { useState, useEffect } from 'react'

//import styles and the ProfileCard component
import './Profiles.css'
import ProfileCard from './ProfileCard'

//create the profiles component
function Profiles() {

    //useState creates a "state variable" that React watches for changes
    // searchTerm = the current value
    // setSearchTerm = function to updaye the value

    const[searchTerm, setSearchTerm] = useState("")

    // State for loading -starts as true
    const [isLoading, setIsLoading] = useState(true)

    //state to hold profile data (starts empty)
    const [profileData, setProfileData] = useState([])

    // useEffect runs code when the component mounts (loads)
    // empty array [] means "run this only once when component first appears"
    useEffect(() => {
        //Log to console (check browser dev tools)
        console.log("Component mounted! Fetching profiles...")

        //simulate fetching data from a server
        // setTimeout waits 1 second (1000ms) before running the code inside
        setTimeout(() => {
            //this is the date we "fetched"
            const fetchedProfiles = [
                {
            name: "Alex",
            username: "alex_smith",
            grade: "sophomore",
            hometown: "Nairobi, KE",
            funFact: "My birthday is on Dillo Day",
            tags: ["electronic music", "break dance", "sushi", "vintage pants", "gymkhana"],
            image: "https://picsum.photos/id/237/80"
            },
            {
                name: "Jordan",
                username: "jordan_lee",
                grade: "junior",
                hometown: "Chicago, IL",
                funFact: "I love hiking",
                tags: ["jazz", "photography", "tacos", "streetwear"],
                image: "https://picsum.photos/id/28/80"

            },
            {
                name: "Taylor",
                username: "taylor_music",
                grade: "freshman",
                hometown: "Seattle, WA",
                funFact: "I play guitar",
                tags: ["indie rock", "coffee","minimalist", "coding"],
                image: "https://picsum.photos/id/58/80",

            },
            {
                name: "Morgan",
                username: "morgan_cat",
                grade: "senior",
                hometown: "Austin, TX",
                funFact: "I have two cats",
                tags: ["hip hop", "BBQ", "gaming", "vintage"],
                image: "https://picsum.photos/id/40/80"

            }
        ]

        //Update state with fetched data
        setProfileData(fetchedProfiles)

        // Set loading to false (data is ready)
        setIsLoading(false)

        console.log("Profiles loaded!")
        }, 1000) // wait 1 second to simulate network delay
    },[]) // Empty array = run once on mount

    //Filter profiles based on serachTerm
    const filteredProfiles = profileData.filter((profile) => {
        const search = searchTerm.toLowerCase()
        const matchesUsername = profile.username.toLowerCase().includes(search)
        const matchesTags = profile.tags.some((tag)=>
        tag.toLowerCase().includes(search))
        return matchesUsername || matchesTags
    })

    return (
        <section className="profiles">
            {/* Section heading */}
            <h2> Explore Personalities</h2>

            {/* Search input */}
            <div className="search-container">
                <input
                type="text"
                placeholder="Search by username or taste..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                />
            </div>
            {/* Show loading message OR profile grid*/}
            {isLoading ? (
                // show this while loading
                <p className="loading">Loading profiles...</p>
            ) : (
                //show this when done loading
            
            <div className="profile-grid">
                {/* Map through FILTERED profiles instead of all profiles */}
                {filteredProfiles.map((profile, index)=> (
                    //Pass each profile's data as props to ProfileCard
                    <ProfileCard
                        key={index}
                        name={profile.name}
                        username={profile.username}
                        grade={profile.grade}
                        hometown={profile.hometown}
                        funFact={profile.funFact}
                        tags={profile.tags}
                        image={profile.image}
                    />
                ))}
            </div>
            )}

            {/* Show message if no results */}
            {!isLoading && filteredProfiles.length === 0 && (
                <p className="no-results">No profiles found matching "{searchTerm}"</p>
            )}
        </section>
    )

}

//Export so App.jsx can use this component
export default Profiles