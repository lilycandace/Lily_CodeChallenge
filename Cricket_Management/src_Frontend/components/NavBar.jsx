import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand" to="/">
                    Cricket Team
                </Link>

                <div>

                    <Link className="btn btn-success" to="/add">

                        Add Player

                    </Link>

                </div>

            </div>

        </nav>

    )

}

export default Navbar;