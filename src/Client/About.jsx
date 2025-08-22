import Footer from "../Component/Footer";
import Header from "../Component/Header";

export default function About(){
  return(
    <>
    <Header></Header>
    
    <div className="hero-wrap js-fullheight" style={{backgroundImage: 'url(images/GirnarHill.jpg)'}}>
      <div className="overlay"></div>
      <div className="container">
        <div className="row no-gutters slider-text js-fullheight align-items-center justify-content-center" data-scrollax-parent="true">
          <div className="col-md-9 text-center ftco-animate" data-scrollax=" properties: { translateY: '70%' }">
            <p className="breadcrumbs" data-scrollax="properties: { translateY: '30%', opacity: 1.6 }"><span className="mr-2"><a href="index.html">Home</a></span> <span>About</span></p>
            <h1 className="mb-3 bread" data-scrollax="properties: { translateY: '30%', opacity: 1.6 }">About Us</h1>
          </div>
        </div>
      </div>
    </div>

    <section className="ftco-section">
    	<div className="container">
    		<div className="row d-md-flex">
	    		<div className="col-md-6 ftco-animate img about-image" style={{backgroundImage: 'url(images/about.jpg)'}}>
	    		</div>
	    		<div className="col-md-6 ftco-animate p-md-5">
		    		<div className="row">
		          <div className="col-md-12 nav-link-wrap mb-5">
		            <div className="nav ftco-animate nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
		              <a className="nav-link active" id="v-pills-whatwedo-tab" data-toggle="pill" href="#v-pills-whatwedo" role="tab" aria-controls="v-pills-whatwedo" aria-selected="true">What we do</a>

		              <a className="nav-link" id="v-pills-mission-tab" data-toggle="pill" href="#v-pills-mission" role="tab" aria-controls="v-pills-mission" aria-selected="false">Our mission</a>

		              <a className="nav-link" id="v-pills-goal-tab" data-toggle="pill" href="#v-pills-goal" role="tab" aria-controls="v-pills-goal" aria-selected="false">Our goal</a>
		            </div>
		          </div>
		          <div className="col-md-12 d-flex align-items-center">
		            
		            <div className="tab-content ftco-animate" id="v-pills-tabContent">

		              <div className="tab-pane fade show active" id="v-pills-whatwedo" role="tabpanel" aria-labelledby="v-pills-whatwedo-tab">
		              	<div>
			                <h2 className="mb-4">known about Gujarat ?</h2>
			              	<p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
			                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nesciunt voluptate, quibusdam sunt iste dolores consequatur</p>
				            </div>
		              </div>

		              <div className="tab-pane fade" id="v-pills-mission" role="tabpanel" aria-labelledby="v-pills-mission-tab">
		                <div>
			                <h2 className="mb-4">manage & guide aboute gujarat </h2>
			              	<p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
			                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nesciunt voluptate, quibusdam sunt iste dolores consequatur</p>
				            </div>
		              </div>

		              <div className="tab-pane fade" id="v-pills-goal" role="tabpanel" aria-labelledby="v-pills-goal-tab">
		                <div>
			                <h2 className="mb-4">Help Our Customer</h2>
			              	<p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
			                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nesciunt voluptate, quibusdam sunt iste dolores consequatur</p>
				            </div>
		              </div>
		            </div>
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
          	<span className="subheading">FAQS</span>
            <h2 className="mb-4"><strong>Frequently</strong> Ask Question</h2>
          </div>
        </div>  
    		<div className="row">
    			<div className="col-md-12 ftco-animate">
    				<div id="accordion">
    					<div className="row">
    						<div className="col-md-6">
    							<div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menuone" aria-expanded="true" aria-controls="menuone">When you reached the first hills? <span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menuone" className="collapse show">
						          <div className="card-body">
												<p>When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove, the headline of Alphabet Village and the subline of her own road, the Line Lane. Pityful a rethoric question ran over her cheek, then she continued her way.</p>
						          </div>
						        </div>
						      </div>

						      <div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menutwo" aria-expanded="false" aria-controls="menutwo"> DId you see the waterfall in gujarat ? <span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menutwo" className="collapse">
						          <div className="card-body">
												<p>Gujarat, known for its diverse landscapes, is home to several stunning waterfalls. Popular ones include Gira Waterfalls near Saputara, a beautiful monsoon-fed cascade; Zarwani Waterfalls in the Shoolpaneshwar Wildlife Sanctuary, offering a serene escape; and Hathni Mata Waterfalls near Pavagadh, surrounded by lush greenery and a picturesque setting.</p>
						          </div>
						        </div>
						      </div>

						      <div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menu3" aria-expanded="false" aria-controls="menu3">Did you know Most popular asiatic lion in our sasan gir ?<span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menu3" className="collapse">
						          <div className="card-body">
												<p>The Asiatic lion, found exclusively in the Gir Forest of Gujarat, India, is a majestic and endangered species. Gir National Park is their last natural habitat, where conservation efforts have helped their population rebound. These lions are smaller than African lions but equally impressive.</p>
						          </div>
						        </div>
						      </div>
    						</div>

    						<div className="col-md-6">
    							<div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menu4" aria-expanded="false" aria-controls="menu4">Did you konw about garba in gujarat ? <span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menu4" className="collapse">
						          <div className="card-body">
												<p>Garba, a traditional dance from Gujarat, is celebrated with great fervor during Navratri. Dancers, dressed in colorful attire, form circles and move rhythmically to folk music. This vibrant dance symbolizes devotion to Goddess Durga and showcases the rich cultural heritage of Gujarat.</p>
						          </div>
						        </div>
						      </div>

						      <div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menu5" aria-expanded="false" aria-controls="menu5">Famous mela in gujarat?<span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menu5" className="collapse">
						          <div className="card-body">
												<p>Gujarat Melas, or fairs, are vibrant celebrations showcasing the state's rich culture and heritage. Popular ones include the Tarnetar Fair, Rann Utsav, and Bhavnath Fair. These events feature traditional music, dance, crafts, and local cuisine, attracting visitors from across India and beyond.</p>
						          </div>
						        </div>
						      </div>

						      <div className="card">
						        <div className="card-header">
										  <a className="card-link" data-toggle="collapse"  href="#menu6" aria-expanded="false" aria-controls="menu6">All Culture & religion about in gujarat?<span className="collapsed"><i className="icon-plus-circle"></i></span><span className="expanded"><i className="icon-minus-circle"></i></span></a>
						        </div>
						        <div id="menu6" className="collapse">
						          <div className="card-body">
												<p>Gujarat's culture is a vibrant tapestry of traditions, art, and heritage. The state is known for its diverse festivals, colorful attire, folk music, and dance forms like Garba and Dandiya. Religiously, Gujarat is predominantly Hindu, with significant Muslim, Jain, Sikh, and Christian communities, reflecting a rich cultural mosaic. Temples, mosques, and other religious sites dot the landscape, illustrating the state's historical and spiritual significance.</p>
						          </div>
						        </div>
						      </div>
    						</div>
    					</div>
				    </div>
    			</div>
    		</div>
    	</div>
    </section>
    <Footer></Footer>
    </>
  )
}