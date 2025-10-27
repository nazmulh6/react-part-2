export default function Friend({friend}){

    console.log(friend)
    const {name, username, email, company, phone } = friend;
    return (
        <div className="subUniversal">
            <h3>Name: {name} </h3>
            <h3>Username: {username} </h3>
            <h3>Email: {email} </h3>
            <h3>Company: {company.name} </h3>
            <h3>Phone: {phone} </h3>
        </div>
    )
}