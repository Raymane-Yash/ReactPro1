import {Link} from "react-router-dom"

function Login(){
    return(
        <div>
            <div className="container form-box my-5 border border-dark shadow-lg rounded bg-light">
<h2 className="text-center text-primary mt-4">LogIN</h2>

                <form action="#">
                    <div className="mb-3  mx-4">
                        <label for="fname" className="form-label fw-bold">Username</label>
                        <input type="text" name="fname" id="fname" className="form-control border-primary"  />
                    </div>
                    <div className="mb-1 mx-4">
                        <label for="pass"  className="form-label fw-bold">Password</label>
                        <input type="password" name="pass" id="pass" className="form-control border-primary" />
                    </div>
                    <div className="mb-3 mx-4">
                        <Link to="/signup" className="text-decoration-none text-primary">don't have account/Create new account</Link>
                        <br />
                       <Link to="/"className="text-decoration-none text-primary">Go back</Link>
                    </div>
                    <div className="mb-3 mx-4 text-center">
                        <button type="submit" className="btn btn-primary px-4 shadow">Login</button>

                    </div>
                </form>
            </div>
        </div>
    )
}
export default Login;