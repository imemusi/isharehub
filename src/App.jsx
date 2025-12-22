import './App.css' // get styles

//import the NavBar component from the components folder
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Profiles from './components/Profiles'
import Footer from './components/Footer'



function App(){ // create component
  return ( // what to display
    <div className="app">
      {/* use NavBar like an HTML tag*/}
      <NavBar />

      {/* Hero section below navbar */}
      <Hero />

      {/* Profiles grid section*/}
      <Profiles />

      {/* Footer at the bottom */}
      <Footer />

    </div>
  )
}

//export this component so other files can use it
export default App //share with other files