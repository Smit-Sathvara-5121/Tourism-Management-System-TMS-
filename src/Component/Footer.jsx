export default function Footer(){
  return(
    <>
      <footer className="ftco-footer ftco-bg-dark ftco-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Farsu..GUJARAT</h2>
              <p>Gujarat's culture is a vibrant blend of traditional and modern influences, known for its rich heritage in arts, music, dance (Garba and Dandiya), festivals (Navratri, Diwali), and cuisine</p>
              <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
                <li className="ftco-animate"><a href="#"><span className="icon-twitter"></span></a></li>
                <li className="ftco-animate"><a href="#"><span className="icon-facebook"></span></a></li>
                <li className="ftco-animate"><a href="#"><span className="icon-instagram"></span></a></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2">Information</h2>
              <ul className="list-unstyled">
                <li><a href="#" className="py-2 d-block">About</a></li>
                <li><a href="#" className="py-2 d-block">Service</a></li>
                <li><a href="#" className="py-2 d-block">Terms and Conditions</a></li>
                <li><a href="#" className="py-2 d-block">Become a partner</a></li>
                <li><a href="#" className="py-2 d-block">Best Price Guarantee</a></li>
                <li><a href="#" className="py-2 d-block">Privacy and Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="col-md">
             <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Customer Support</h2>
              <ul className="list-unstyled">
                <li><a href="#" className="py-2 d-block">FAQ</a></li>
                <li><a href="#" className="py-2 d-block">Payment Option</a></li>
                <li><a href="#" className="py-2 d-block">Booking Tips</a></li>
                <li><a href="#" className="py-2 d-block">How it works</a></li>
                <li><a href="#" className="py-2 d-block">Contact Us</a></li>
                <li><a href="/AdminLogin" className="py-2 d-block"> Admin </a></li>
              </ul> 
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
            	<h2 className="ftco-heading-2">Have a Questions?</h2>
            	<div className="block-23 mb-3">
	              <ul>
	                <li><span className="icon icon-map-marker"></span><span className="text">104, pandurang socity malpure road</span></li>
	                <li><a href="#"><span style={{marginRight:"20px"}}> <i className="fa-solid fa-phone"></i> </span><span className="text"> +91 9428481370</span></a></li>
	                <li><a href="#"><span className="icon icon-envelope"></span><span className="text">info@smitsathvara.com</span></a></li>
	              </ul>
	            </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">

            <p>
              {/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
  Copyright &copy;<script>document.write(new Date().getFullYear());</script> All rights reserved | This template is made with <i className="icon-heart" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank">smit sathvara</a>
  {/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
  </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}