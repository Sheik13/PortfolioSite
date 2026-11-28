
function Projects(){
    return (
        <>
        <div id='projects'>
      <h1>Projects</h1>
      <ul id='projectlist'>
        <li><h3>Bloodwave</h3>
            <a href='https://github.com/Geeknerd1337/Bloodwave'>Github</a>
            <br></br>
            <a href ='https://www.youtube.com/watch?v=ZYDY7x6x1kE'>Video</a>
            <p>Wave based combat game, written in Ian Parberry’s LARC engine.</p>
        </li>
        <li><h3>SeeColour</h3>
            <a href='https://github.com/wajdialjedaani/SeeColor'>Github</a>
            <br></br>
            <a href='https://seecolor-unt.web.app/'>Link</a>
            <p>Web app that rates an image on colour blindness accessibility,
               and gives tips on how to improve that.</p>
        </li>
        <li><h3>SightLine</h3>
            <a href='https://sight-line.vercel.app/'>Link</a>
            <p>Web app that analyses videos for flashing, luminance,
               and blue light accessibility, and gives feedback to improve them.</p>
        </li>
      </ul>
    </div>
    </>
    )
}

export default Projects;