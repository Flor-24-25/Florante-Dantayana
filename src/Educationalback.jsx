function Educationalback({
elementary, elementaryYear, juniorHigh, juniorHighYear,
seniorHigh, seniorHighYear,college, collegeYear}) {
return(
    <div className="section">
        <h1>Educational Background</h1>
        <p><b>Elementary:</b> <br/>{elementary}</p>
        <p><b>Year Graduated:</b>{elementaryYear}</p>
        <p><b>Junior High:</b> <br/>{juniorHigh}</p>        
        <p><b>Year Graduated:</b>{juniorHighYear}</p>
        <p><b>Senior High:</b> <br/>{seniorHigh}</p>
        <p><b>Year Graduated:</b>{seniorHighYear}</p>
        <p><b>College:</b><br/>{college}</p>
        <p><b>Year Graduated:</b>{collegeYear}</p>
    </div>
)

}
export default Educationalback;