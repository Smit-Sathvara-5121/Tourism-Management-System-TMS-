import axios from "axios";
import Footer from "../Component/Footer";
import Header from "../Component/Header";
import { useEffect, useState } from "react";

export default function Home() {
  const URL = "http://localhost:8080";

  const [packageData, setPackageData] = useState([]);
  const[hotelData, setHotelData] = useState([]);

  async function PackageData() {
    axios
      .get(`${URL}/package/`)
      .then((response) => {
        if (response.status === 200) {
          const Data = response.data.List;
          setPackageData(Data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  async function HotelData() {
    axios
      .get(`${URL}/hotelbooking/`)
      .then((response) => {
        if (response.status === 200) {
          const Data = response.data.List;
          setHotelData(Data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    PackageData();
    HotelData();
  }, []);

  return (
    <>
      <Header></Header>
      <div
        className="hero-wrap js-fullheight"
        style={{ backgroundImage: "url(images/gujarat-bg-2.jpg)" }}
      >
        <div className="overlay"></div>
        <div className="container">
          <div
            className="row no-gutters slider-text js-fullheight align-items-center justify-content-start"
            data-scrollax-parent="true"
          >
            <div
              className="col-md-9 ftco-animate"
              data-scrollax=" properties: { translateY: '70%' }"
            >
              <h1
                className="mb-4"
                data-scrollax="properties: { translateY: '30%', opacity: 1.6 }"
              >
                <strong>
                  {" "}
                  Explore Gujarat <br />
                </strong>{" "}
                your amazing place{" "}
              </h1>
              <p data-scrollax="properties: { translateY: '30%', opacity: 1.5 }">
                Find great places to stay, eat, shop, or visit from local
                experts
              </p>
              <div className="block-17 my-4">
                <form action="" method="post" className="d-block d-flex">
                  <div className="fields d-block d-flex">
                    <div className="textfield-search one-third">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ex: food, service, hotel"
                      />
                    </div>
                    <div className="select-wrap one-third">
                      <div className="icon">
                        <span className="ion-ios-arrow-down"></span>
                      </div>
                      <select
                        name=""
                        id=""
                        className="form-control"
                        placeholder="Keyword search"
                      >
                        <option value="">Where</option>
                        <option value="">Polo Forest</option>
                        <option value="">Pavagadh Hills</option>
                        <option value="">Kutch</option>
                        <option value="">Saurastra</option>
                      </select>
                    </div>
                  </div>
                  <input
                    type="submit"
                    className="search-submit btn btn-primary"
                    value="Search"
                  />
                </form>
              </div>
              <p>Or browse the highlights</p>
              <p className="browse d-md-flex">
                <span className="d-flex justify-content-md-center align-items-md-center">
                  <a href="#">
                    <i className="flaticon-fork"></i>Restaurant
                  </a>
                </span>
                <span className="d-flex justify-content-md-center align-items-md-center">
                  <a href="#">
                    <i className="flaticon-hotel"></i>Hotel
                  </a>
                </span>
                <span className="d-flex justify-content-md-center align-items-md-center">
                  <a href="#">
                    <i className="flaticon-meeting-point"></i>Places
                  </a>
                </span>
                <span className="d-flex justify-content-md-center align-items-md-	center">
                  <a href="#">
                    <i className="flaticon-shopping-bag"></i>Shopping
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="ftco-section services-section bg-light">
        <div className="container">
          <div className="row d-flex">
            <div className="col-md-3 d-flex align-self-stretch ftco-animate">
              <div className="media block-6 services d-block text-center">
                <div className="d-flex justify-content-center">
                  <div className="icon">
                    <span className="flaticon-guarantee"></span>
                  </div>
                </div>
                <div className="media-body p-2 mt-2">
                  <h3 className="heading mb-3">Best Price Guarantee</h3>
                  <p>
                    A small river named Duden flows by their place and supplies.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex align-self-stretch ftco-animate">
              <div className="media block-6 services d-block text-center">
                <div className="d-flex justify-content-center">
                  <div className="icon">
                    <span className="flaticon-like"></span>
                  </div>
                </div>
                <div className="media-body p-2 mt-2">
                  <h3 className="heading mb-3">Travellers Love Us</h3>
                  <p>
                    A small river named Duden flows by their place and supplies.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex align-self-stretch ftco-animate">
              <div className="media block-6 services d-block text-center">
                <div className="d-flex justify-content-center">
                  <div className="icon">
                    <span className="flaticon-detective"></span>
                  </div>
                </div>
                <div className="media-body p-2 mt-2">
                  <h3 className="heading mb-3">Best Travel Agent</h3>
                  <p>
                    A small river named Duden flows by their place and supplies.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex align-self-stretch ftco-animate">
              <div className="media block-6 services d-block text-center">
                <div className="d-flex justify-content-center">
                  <div className="icon">
                    <span className="flaticon-support"></span>
                  </div>
                </div>
                <div className="media-body p-2 mt-2">
                  <h3 className="heading mb-3">Our Dedicated Support</h3>
                  <p>
                    A small river named Duden flows by their place and supplies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-start mb-5 pb-3">
            <div className="col-md-7 heading-section ftco-animate">
              <span className="subheading">Special Offers</span>
              <h2 className="mb-4">
                <strong>Top</strong> Tour Packages
              </h2>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            {packageData.slice(0, 5).map((item, index) => {
              return (
                <>
                  <div className="col-sm col-md-6 col-lg ftco-animate">
                    <div className="destination">
                      <a
                        href="#"
                        className="img img-2 d-flex justify-content-center align-items-center"
                        style={{
                          backgroundImage: `url(${item.image})`,
                        }}
                      >
                        <div className="icon d-flex justify-content-center align-items-center">
                          <span className="icon-search2"></span>
                        </div>
                      </a>
                      <div className="text p-3">
                        <div className="d-flex">
                          <div className="one">
                            <h3>
                              <a href="#">{item.title}</a>
                            </h3>
                            <p className="rate">
                              <i className="icon-star"></i>
                              <i className="icon-star"></i>
                              <i className="icon-star"></i>
                              <i className="icon-star"></i>
                              <i className="icon-star-o"></i>
                              <span>{item.rating} Rating</span>
                            </p>
                          </div>
                          <div className="two">
                            <span className="price"> {item.price} ₹ </span>
                          </div>
                        </div>
                        <p> {item.discription}</p>
                        <p className="days">
                          <span> {item.duration}</span>
                        </p>
                        <hr />
                        <p className="bottom-area d-flex">
                          <span>{item.location}</span>
                          <span className="ml-auto">
                            <a href="#">Book Now</a>
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row justify-content-start mb-5 pb-3">
            <div className="col-md-7 heading-section ftco-animate">
              <span className="subheading">Special Offers</span>
              <h2 className="mb-4">
                <strong> Heritage </strong> Hotels Of Gujarat
              </h2>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            { hotelData.slice(0,5).map((hotelitem,index) => {
          return (
            <>
             <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: `url(${hotelitem.image})` }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#">{hotelitem.title}</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>{hotelitem.rating} Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        {hotelitem.price} ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                  {hotelitem.discription}
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                     {hotelitem.location}
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            </>
          )
            })}
           
            {/* <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h13.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#">Gondal</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        4000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                       Gondal, Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{
                    backgroundImage: "url(images/Dowlat-Villas-Palace.jpg)",
                  }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#"> Dowlat Villas Himmatnagar</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        4000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                      sabarkatha
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h8.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#">Hotel vila of Ahamdabad </a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        6000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                       Diu, Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/statueofunity.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#"> Tent City</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        5000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                     Statue of Unity
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row justify-content-start mb-5 pb-3">
            <div className="col-md-7 heading-section ftco-animate">
              <span className="subheading">Special Offers</span>
              <h2 className="mb-4">
                <strong> Heritage </strong> Hotels Of Gujarat
              </h2>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h5.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#"> palace of saurastra</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        2000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>Vijaynager, Gujarat</span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/image.png)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#">Hotel, kutch</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        4000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>kutch , Gujarat</span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h14.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#"> Hotel, Saurastra</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        4000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>Saurastra,kutch</span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h7.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#">Hotel, Diu </a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        6000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>Diu, Gujarat</span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm col-md-6 col-lg ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h2.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <div className="d-flex">
                    <div className="one">
                      <h3>
                        <a href="#"> Tent City</a>
                      </h3>
                      <p className="rate">
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star"></i>
                        <i className="icon-star-o"></i>
                        <span>8 Rating</span>
                      </p>
                    </div>
                    <div className="two">
                      <span className="price per-price">
                        5000 ₹<br />
                        <small>/night</small>
                      </span>
                    </div>
                  </div>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>Statue of Unity,Gujarat</span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section testimony-section bg-light">
        <div className="container">
          <div className="row justify-content-start">
            <div className="col-md-5 heading-section ftco-animate">
              <span className="subheading">Best Directory Website</span>
              <h2 className="mb-4 pb-3">
                <strong>Why</strong> Choose Gujarat?
              </h2>
              <p>
                Gujarat culture is a blend of diverse traditions, colorful
                festivals, vibrant folk dances, music, exquisite cuisine,
                intricate crafts, and warm hospitality, reflecting a rich
                historical and cultural heritage.
              </p>
              <p>
                Gujarat's culture is a vibrant blend of traditional and modern
                influences, known for its rich heritage in arts, music, dance
                (Garba and Dandiya), festivals (Navratri, Diwali), and cuisine.
                The state is also renowned for its colorful textiles, intricate
                embroidery, and strong community values.
              </p>
              <p>
                <a
                  href="#"
                  className="btn btn-primary btn-outline-primary mt-4 px-4 py-3"
                >
                  Read more
                </a>
              </p>
            </div>
            <div className="col-md-1"></div>
            <div className="col-md-6 heading-section ftco-animate">
              <span className="subheading">Special</span>
              <h2 className="mb-4 pb-3">
                <strong>Most</strong> visited Places
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section">
        <div className="container">
          <div className="row justify-content-start mb-5 pb-3">
            <div className="col-md-7 heading-section ftco-animate">
              <span className="subheading">Special Offers</span>
              <h2 className="mb-4">
                <strong>Popular</strong> Restaurants
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/res-1.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <h3>
                    <a href="#">Restaurant in kutch</a>
                  </h3>
                  <p className="rate">
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star-o"></i>
                    <span>5 Rating</span>
                  </p>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                      <i className="icon-map-o"></i> bhuj,Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/Ambika.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <h3>
                    <a href="#">Restaurant in saputara</a>
                  </h3>
                  <p className="rate">
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star-o"></i>
                    <span>5 Rating</span>
                  </p>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                      <i className="icon-map-o"></i> saputara, Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/cuisine.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <h3>
                    <a href="#">Restaurant in Saurastra</a>
                  </h3>
                  <p className="rate">
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star-o"></i>
                    <span>5 Rating</span>
                  </p>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                      <i className="icon-map-o"></i> Dwarika, Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 ftco-animate">
              <div className="destination">
                <a
                  href="#"
                  className="img img-2 d-flex justify-content-center align-items-center"
                  style={{ backgroundImage: "url(images/h5.jpg)" }}
                >
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className="icon-search2"></span>
                  </div>
                </a>
                <div className="text p-3">
                  <h3>
                    <a href="#">Restaurant in Diu</a>
                  </h3>
                  <p className="rate">
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star-o"></i>
                    <span>5 Rating</span>
                  </p>
                  <p>
                    Far far away, behind the word mountains, far from the
                    countries
                  </p>
                  <hr />
                  <p className="bottom-area d-flex">
                    <span>
                      <i className="icon-map-o"></i> Diu , Gujarat
                    </span>
                    <span className="ml-auto">
                      <a href="#">Book Now</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-start mb-5 pb-3">
            <div className="col-md-7 heading-section ftco-animate">
              <span className="subheading">Recent Blog</span>
              <h2>
                <strong>Culture</strong> &amp; Lifestyle
              </h2>
            </div>
          </div>
          <div className="row d-flex">
            <div className="col-md-3 d-flex ftco-animate">
              <div className="blog-entry align-self-stretch">
                <a
                  href="blog-single.html"
                  className="block-20"
                  style={{ backgroundImage: "url(images/garba.jpg)" }}
                ></a>
                <div className="text p-4 d-block">
                  <span className="tag"> Gujarat , Garba culture</span>
                  <h3 className="heading mt-3">
                    <a href="#">
                      Gujatati pople are not live without garba In gujarat garba
                      is colorfull traditional It is a concentric circules
                      comprising of male and female participants
                    </a>
                  </h3>
                  <div className="meta mb-3">
                    <div>
                      <a href="#">July 12, 2024</a>
                    </div>
                    <div>
                      <a href="#">Admin</a>
                    </div>
                    <div>
                      <a href="#" className="meta-chat">
                        <span className="icon-chat"></span> 3
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex ftco-animate">
              <div className="blog-entry align-self-stretch">
                <a
                  href="blog-single.html"
                  className="block-20"
                  style={{ backgroundImage: "url(images/kutchc.jpg)" }}
                ></a>
                <div className="text p-4">
                  <span className="tag"> kutch Culture</span>
                  <h3 className="heading mt-3">
                    <a href="#">
                      Kutch culture is vibrant, rich in traditions, with
                      exquisite handicrafts, folk music, dance, colorful attire,
                      and unique festivals, reflecting Gujarat's heritage.
                    </a>
                  </h3>
                  <div className="meta mb-3">
                    <div>
                      <a href="#">July 12, 202</a>
                    </div>
                    <div>
                      <a href="#">Admin</a>
                    </div>
                    <div>
                      <a href="#" className="meta-chat">
                        <span className="icon-chat"></span> 3
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex ftco-animate">
              <div className="blog-entry align-self-stretch">
                <a
                  href="blog-single.html"
                  className="block-20"
                  style={{
                    backgroundImage: "url(images/saurashtraculture.jpg)",
                  }}
                ></a>
                <div className="text p-4">
                  <span className="tag"> Saurashtra old culture</span>
                  <h3 className="heading mt-3">
                    <a href="#">
                      Saurashtra culture in Gujarat is marked by its rich
                      history, vibrant folk traditions, intricate embroidery,
                      distinctive architecture, festive celebrations.
                    </a>
                  </h3>
                  <div className="meta mb-3">
                    <div>
                      <a href="#">July 12, 202</a>
                    </div>
                    <div>
                      <a href="#">Admin</a>
                    </div>
                    <div>
                      <a href="#" className="meta-chat">
                        <span className="icon-chat"></span> 3
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex ftco-animate">
              <div className="blog-entry align-self-stretch">
                <a
                  href="blog-single.html"
                  className="block-20"
                  style={{ backgroundImage: "url(images/dangculture.jpg)" }}
                ></a>
                <div className="text p-4">
                  <span className="tag">West Gujarat culture</span>
                  <h3 className="heading mt-3">
                    <a href="#">
                      Dang people's culture is tribal, featuring traditional
                      music, dance, art, nature worship, and a deep connection
                      to the forest and ancestral customs.
                    </a>
                  </h3>
                  <div className="meta mb-3">
                    <div>
                      <a href="#">July 12, 202</a>
                    </div>
                    <div>
                      <a href="#">Admin</a>
                    </div>
                    <div>
                      <a href="#" className="meta-chat">
                        <span className="icon-chat"></span> 3
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section-parallax">
        <div className="parallax-img d-flex align-items-center">
          <div className="container">
            <div className="row d-flex justify-content-center">
              <div className="col-md-7 text-center heading-section heading-section-white ftco-animate">
                <h2>Subcribe to our Newsletter</h2>
                <p>
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                  Separated they live in
                </p>
                <div className="row d-flex justify-content-center mt-5">
                  <div className="col-md-8">
                    <form action="#" className="subscribe-form">
                      <div className="form-group d-flex">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter email address"
                        />
                        <input
                          type="submit"
                          value="Subscribe"
                          className="submit px-3"
                        />
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer></Footer>
    </>
  );
}
