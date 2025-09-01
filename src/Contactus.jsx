function Contactus(){
    return (
        <>
        <div className="container justify-content-center bg-light my-5 py-3 rounded" style={{maxWidth:500}}>

            <form action="">
                <div className="mb-3 text-center ">
                    <h3>Contact US</h3>
                </div>
                <div className="mb-3">
                    <label htmlFor="problem" className="form-label">Issue?</label>
                    <input type="text" name="problem" id="problem" className="form-control" />
                </div>
                <div className="mb-3">
                    <label htmlFor="feedback" className="form-label">Feedback about our srvices</label>
                    <textarea name="feedback" id="feedback" rows="4" className="form-control"></textarea>
                </div>
                <div className="mb-3">
                    <label htmlFor="suggestion"  className="form-label">Suggestion to Improve</label>
                    <textarea name="suggestion" id="suggestion" rows="2"  className="form-control"></textarea>
                </div>
                <div className="mb-3">
                    <button type="submit" className="btn btn-danger px-5 ">Submit</button>
                </div>
            </form>

        </div>
        </>
    )
}

export default Contactus;