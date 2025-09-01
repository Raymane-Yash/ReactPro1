import image from './assets/image.png';

function Content(){
    return (
        <div className="container-fluid bg-light text-dark mainClass ">
            <img src={image} alt="" className='ms-5'/>
        </div>
    )
}


export default Content;