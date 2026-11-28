import Card from "./Card";

function Skills(){
    return (
        <>
              <h2>Skills</h2>
      <div id='skills'>

            <div>
          <h3>Languages</h3>
          <ul id='langlist'>
            <li><Card skill='C++'/></li>
            <li><Card skill='Java'/></li>
            <li><Card skill='Javascript'/></li>
            <li><Card skill='Python'/></li>
            <li><Card skill='HTML/CSS'/></li>
            <li><Card skill='SQL'/></li>
            <li><Card skill='C#'/></li>
            <li><Card skill='x86 Assembly'/></li>
          </ul>
          </div>

        <div>
          <h3>Other Skills</h3>
          <ul id='skillslist'>
            <li><Card skill='Calculus'/></li>
            <li><Card skill='Probability'/></li>
            <li><Card skill='Technical Writing'/></li>
            <li><Card skill='Problem Solving'/></li>
            <li><Card skill='Medical Terminology'/></li>
          </ul>
          </div>

          <div>
          <h3>Technologies</h3>
          <ul id='framelist'>
            <li><Card skill='React.JS'/></li>
            <li><Card skill='Node.JS'/></li>
            <li><Card skill='Render'/></li>
            <li><Card skill='Next.JS'/></li>
            <li><Card skill='Bootstrap'/></li>
            <li><Card skill='Express.JS'/></li>
            <li><Card skill='Postgres'/></li>
            <li><Card skill='Git'/></li>
          </ul>
          </div>


      </div>
        </>
    )
}

export default Skills;