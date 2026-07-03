import react from 'react';
import { Link } from 'react-router-dom';
function Header() {
  return (
    <>
   
    <div>
<div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'white', padding: '10px' }}>
{/*parent div*/}
<div style={{ backgroundColor: 'white', padding: '10px' , justifyContent: 'center' }}>   {/*child1 div*/}
<li><Link to="/Details"><h2 style={{ color: 'black' }}>Details</h2></Link></li>
</div>
<div style={{ backgroundColor: 'white', padding: '10px',justifyContent: 'center' }}  >
    {/*child 2div*/}
  <li><Link to="/Education"><h2 style={{ color: 'black' }}>Education</h2></Link></li>
</div>
<div style={{ backgroundColor: 'white', padding: '10px', justifyContent: 'center' }}    >
    {/*child3 div*/}
 <li>  <Link to="/Projects"><h2 style={{ color: 'black' }}>Projects</h2></Link></li>

</div>
<div style={{ backgroundColor: 'white', padding: '10px', justifyContent: 'center'    }}  >
    {/*child4 div*/}
  <li>  <Link to="/Certificate"><h2 style={{ color: 'black' }}>Certificates</h2></Link></li>


</div>
<div style={{ backgroundColor: 'white', padding: '10px', justifyContent: 'center'    }}  >
    {/*child4 div*/}
   <li> <Link to="/Skills"><h2 style={{ color: 'black' }}>Skills</h2></Link></li>


</div>
</div>
    </div>
    </>
  );
}

export default Header;