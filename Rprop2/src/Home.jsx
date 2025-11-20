import Contact from './Contact'

export default function Home(props) {
    const age = 18
    return(
        <div>
            <h1>wlcome mrs.{props.fname}</h1>
            <Contact lname = {props.fname}  age = {age}/>

        </div>
    )
}