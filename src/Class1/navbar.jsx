import {Link} from "react-router-dom";
export default function Navbar()
{
    return(
        <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"20px",marginLeft:"20px"}}>
            <div>
                <img width="100px" height="100px" src="https://thf.bing.com/th/id/OIP.cKHSbe-r_N1dDOe9ISM-zgHaEU?w=304&h=180&c=7&r=0&o=7&cb=thfc1falcon4&dpr=1.5&pid=1.7&rm=3"></img>
            </div>
            <div style={{display:"flex",gap:"30px",fontSize:"2 rem"}}>
                <Link to="/" style={{color:"blue"}}>Home</Link>
                <Link to="/hotels" style={{color:"blue"}}>Listings</Link>
                <Link to="/contact" style={{color:"blue"}}>Contact</Link>
                </div>
        </header>
    );
}