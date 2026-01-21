function FullInfo({firstName, lastName, middleName,address,birthdate}){
return(
    <div className="section">
        <h1>Personal Information</h1>
        <p><b>Full Name:</b><br/>{firstName}</p>
        <p><b>Last Name:</b><br/>{lastName}</p>
        <p><b>Middle Name:</b><br/>{middleName}</p>
        <p><b>Address:</b> <br/>{address}</p>
        <p><b>Birthdate:</b> <br/>{birthdate}</p>
    </div>
)
}

export default FullInfo;