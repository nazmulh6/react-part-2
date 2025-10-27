import { use } from "react"

export default function Hawkers({hawkersPromise}){
    const hawkers = use(hawkersPromise);
    return(
        <div className="universal">
            <h2>Hawkers: {hawkers.length} </h2>
        </div>
    )
}