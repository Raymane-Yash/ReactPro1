import { Link } from "react-router";

function Signup(){
    return (
        <>
        <div className="container form-box border border-primary shadow-lg rounded mt-4 px-5 bg-light py-3">
            <form action="#">
                <div className="mb-3 ">
                    <p className="text-center fs-1 fw-bold mt-3 text-primary">Sign Up</p>
                </div>
                <div className="mb-3">
                    <label htmlFor="fname" className="form-label fw-bold ">First name:</label>
                    <input type="text" id="fname" name="fname" className="form-control border-primary" />
                </div>

                 <div className="mb-3">
                    <label htmlFor="lname" className="form-label fw-bold ">Last name:</label>
                    <input type="text" id="lname" name="lname" className="form-control border-primary" />
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-bold ">Email</label>
                    <input type="email" name="email" id="email"  className="form-control border-primary"/>
                </div>
                <div className="mb-3">
                    <label htmlFor="gender" className="form-label fw-bold ">Gender:</label>
                    <input type="radio" name="gen" id="male" className="ms-2" />
                    <label htmlFor="male" className="form-label fw-bold ms-1 ">Male</label>
                    <input type="radio" name="gen" id="Female" className="ms-2" />
                    <label htmlFor="Female"  className="form-label fw-bold ms-1">Female</label>

                </div>

                <div className="mb-3">
                    <label htmlFor="phone" className="form-label fw-bold ">Phone </label>
                    <input type="number" name="phone" id="phone" className="form-control border-primary"  />

                </div>

                <div className="mb-3">
                    <Link to="/" className="text-decoration-none text-primary">Go back</Link>
                </div>

                <div className="mt-4 mb-1 text-center">
                    <button type="submit" className="btn btn-primary px-3 fw-bold ">SignUp</button>
                </div>
            </form>
        </div>
        </>
    )
}

export default Signup;