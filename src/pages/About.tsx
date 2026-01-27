import Header from "../components/header/Header";
import strings from '../constants/strings';
import '../App.css'

function About() {
    return (
        <>
            <Header />
            <h1>{strings.ABOUT_TITLE}</h1>
            <h2>{strings.ABOUT_SUBTITLE}</h2>
        </>
    )
}

export default About;