import { useState } from 'react'
import './App.css'
import './style.css'
function App() {

    return (
        <>
            {/* <!-- Header--> */}

            <div className="header header-transparent">
                <div className="container-fluid">
                    {/* <!-- Brand--> */}
                    <div className="inner-header"><a className="inner-brand" href="https://offsetcode.com/themes/boomerang/1.3.1/index.html">Boomerang</a></div>
                    {/* <!-- Navigation--> */}
                    <div className="inner-navigation collapse">
                        <div className="inner-nav">

                            <ul>
                                <li className="menu-item-has-children menu-item-has-mega-menu"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Home</span></a>
                                    <div className="mega-menu">
                                        <ul className="sub-menu mega-menu-row" data-background="assets/images/menu-3.jpg" style={{ backgroundImage: 'url("../assets/images/menu-3.jpg")' }}>
                                            {/* <!-- Column 1--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Multi Page</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index.html">Parallax</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-3.html">Slider - Fade</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-2.html">Slider - Slide</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-7.html">Gradient Style 1</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-8.html">Gradient Style 2</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-6.html">Local Video</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-5.html">Vimeo Video</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/index-4.html">Youtube Video</a></li>
                                                </ul>
                                            </li>
                                            {/* <!-- Column 2--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">One Page</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index.html">Parallax</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-3.html">Slider - Fade</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-2.html">Slider - Slide</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-7.html">Gradient Style 1</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-8.html">Gradient Style 2</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-6.html">Local Video</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-5.html">Vimeo Video</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/op-index-4.html">Youtube Video</a></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="menu-item-has-children menu-item-has-mega-menu"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Pages</span></a>
                                    <div className="mega-menu">
                                        <ul className="sub-menu mega-menu-row" data-background="assets/images/menu-1.jpg" style={{ backgroundImage: 'url("assets/images/menu-1.jpg")' }}>
                                            {/* <!-- Column 1--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Pages 1</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/about-1.html">About Us 1</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/about-2.html">About Us 2</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/services-1.html">Services 1</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/services-2.html">Services 2</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/timeline.html">Timeline</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/pricing-1.html">Pricing</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/faqs.html">FAQs</a></li>
                                                </ul>
                                            </li>
                                            {/* <!-- Column 2--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Pages 2</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/sign-in.html">Sign in</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/sign-up.html">Sign Up</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/recover-password.html">Password</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/contact-3.html">Contact</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/contact-2.html">Map Contact</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/contact-1.html">Image Contact</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/invoice.html">Invoice</a></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Portfolio</span></a>
                                    <ul className="sub-menu">
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-7.html">Carousel</a></li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Wide</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-1.html">5 Columns</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-2.html">4 Columns</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-3.html">3 Columns</a></li>
                                            </ul>
                                        </li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Boxed</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-4.html">4 Columns</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-5.html">3 Columns</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-6.html">2 Columns</a></li>
                                            </ul>
                                        </li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Single</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-1.html">Sidebar Stack</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-2.html">Sidebar Slides</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-3.html">Sidebar Gallery</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-4.html">Centered Stack</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-5.html">Centered Slides</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-6.html">Centered Gallery</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Blog</span></a>
                                    <ul className="sub-menu">
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">classNameic</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-1.html">Right Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-2.html">Left Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-3.html">No Sidebar</a></li>
                                            </ul>
                                        </li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Masonry</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-4.html">Right Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-5.html">Left Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-6.html">No Sidebar</a></li>
                                            </ul>
                                        </li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Side Image</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-7.html">Right Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-8.html">Left Sidebar</a></li>
                                            </ul>
                                        </li>
                                        <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Single Post</a>
                                            <ul className="sub-menu">
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-single-1.html">Right Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-single-2.html">Left Sidebar</a></li>
                                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/blog-single-3.html">No Sidebar</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li className="menu-item-has-children"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Shop</span></a>
                                    <ul className="sub-menu">
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-grid-1.html">Shop 2 Columns</a></li>
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-grid-2.html">Shop 3 Columns</a></li>
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-grid-3.html">Shop 4 Columns</a></li>
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-single-1.html">Single Product</a></li>
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-checkout.html">Checkout</a></li>
                                        <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/shop-cart-1.html">Cart</a></li>
                                    </ul>
                                </li>
                                <li className="menu-item-has-children menu-item-has-mega-menu"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span">Components</span></a>
                                    <div className="mega-menu" >
                                        <ul className="sub-menu mega-menu-row" data-background="assets/images/menu-2.jpg" style={{ backgroundImage: 'url("assets/images/menu-2.jpg")' }}>
                                            {/* <!-- Column 1--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Group 1</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-alerts.html"><i className="fas fa-exclamation-triangle"></i> Alerts</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-accordion.html"><i className="fas fa-plus-square"></i> Accordion</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-buttons.html"><i className="fas fa-link"></i> Buttons</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-clients.html"><i className="fab fa-amazon"></i> Clients</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-counters.html"><i className="fas fa-superscript"></i> Counters</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-maps.html"><i className="fas fa-map"></i> Google Maps</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-grid.html"><i className="fas fa-th"></i> Grid</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-hero.html"><i className="fas fa-object-ungroup"></i> Hero</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-iconbox.html"><i className="fas fa-bold"></i> IсonBox</a></li>
                                                </ul>
                                            </li>
                                            {/* <!-- Column 2--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Group 2</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-forms.html"><i className="fas fa-align-justify"></i> Inputs</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-modal.html"><i className="fas fa-plus-square"></i> Modal</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-pie.html"><i className="fas fa-chart-pie"></i> Pie charts</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-pricing.html"><i className="fas fa-dollar-sign"></i> Pricing Tables</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-progress.html"><i className="fas fa-tasks"></i> Progress Bars</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-sections.html"><i className="fas fa-object-ungroup"></i> Sections</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-sliders.html"><i className="fas fa-images"></i> Sliders</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-tabs.html"><i className="fas fa-columns"></i> Tabs</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-team.html"><i className="far fa-user-circle"></i> Team</a></li>
                                                </ul>
                                            </li>
                                            {/* <!-- Column 3--> */}
                                            <li className="menu-item-has-children mega-menu-col"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Group 3</a>
                                                <ul className="sub-menu">
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-testimonials.html"><i className="fas fa-quote-right"></i> Testimonials</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-tooltips.html"><i className="far fa-question-circle"></i> Tooltips</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-typography.html"><i className="fas fa-font"></i> Typography</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/components-video.html"><i className="fab fa-youtube"></i> Video</a></li>
                                                    <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/documentation.html"><i className="fas fa-info-circle"></i> Documentation</a></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li><a href="https://offsetcode.com/themes/boomerang/1.3.1/start.html"><span className="menu-item-span">Demos</span></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="extra-nav">
                        <ul>
                            <li><a className="top-bar-cart" href="https://offsetcode.com/themes/boomerang/1.3.1/shop-cart-1.html"><span className="menu-item-span"><i className="bi bi-cart"></i><span>3</span></span></a></li>
                            <li><a className="off-canvas-open" href="https://offsetcode.com/themes/boomerang/1.3.1/#"><span className="menu-item-span"><i className="bi bi-list"></i></span></a></li>
                            <li className="nav-toggle"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#" data-toggle="collapse" data-target=".inner-navigation"><span className="menu-item-span"><i className="bi bi-list"></i></span></a></li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* <!-- Header end--> */}

            {/* wrapper */}
            <div className='wrapper'>

                {/* Hero */}
                <section className="module-cover parallax text-center fullscreen" data-background="assets/images/module-2.jpg" data-overlay="0.6" style={{ backgroundImage: "none", zIndex: 0 }} data-jarallax-original-styles='background-image: url("assets/images/module-2.jpg");'>
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12">
                                <h1 className="m-b-20">
                                    <strong>Your customers will love you one minute from now.</strong>
                                </h1>
                                <p className="m-b-40">
                                    See how your users experience your website in realtime or view trends to see any changes in performance over time.
                                </p>
                                <p>
                                    <a className="btn btn-lg btn-circle btn-brand" href="https://offsetcode.com/themes/boomerang/1.3.1/#">Get Started
                                    </a>
                                    <a className="btn btn-lg btn-circle btn-outline-new-white" href="https://offsetcode.com/themes/boomerang/1.3.1/#">Learn More
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="overlay-background" style={{ opacity: 0.6 }}></div>
                    <div id="jarallax-container-0" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden", zIndex: -100, }}>
                        <div style={{ backgroundPosition: "50% 50%", backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundImage: 'url("https://offsetcode.com/themes/boomerang/1.3.1/assets/images/module-2.jpg")', position: "absolute", top: 0, left: 0, width: "1351px", height: "641px", overflow: "hidden", pointerEvents: "none", transformStyle: "preserve-3d", backfaceVisibility: "hidden", willChange: "transform, opacity", marginTop: 0, transform: "translate3d(0px, 0px, 0px)", }}>
                        </div>
                    </div>
                </section>
                {/* Hero end */}

                {/* About */}
                <section className="module divider-bottom">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6 m-auto text-center">
                                <h1>Your Site, Your Way.</h1>
                                <p className="lead">
                                    See how your users experience your website in realtime or view trends to see any changes in performance over time.
                                </p>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <div className="space" data-my="60px" style={{ marginTop: "60px" }}></div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <p>
                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/main/mega-mockup.png" alt="" />
                                </p>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <div className="space" data-my="30px" style={{ marginTop: "30px" }}></div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-lg-3 col-md-6">
                                <div className="icon-box text-center">
                                    <div className="icon-box-icon"><span className="bi bi-columns"></span></div>
                                    <div className="icon-box-title">
                                        <h6>Visual Composer</h6>
                                    </div>
                                    <div className="icon-box-content">
                                        <p>Lorem ipsum dolor sit amet consectetuer adipiscing elit sed diam lorem ipsum amet.</p>
                                    </div>
                                    <div className="icon-box-link"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Read more</a></div>
                                </div>
                            </div>

                            <div className="col-lg-3 col-md-6">
                                <div className="icon-box text-center">
                                    <div className="icon-box-icon"><span className="bi bi-trophy"></span></div>
                                    <div className="icon-box-title">
                                        <h6>Revolution Slider</h6>
                                    </div>
                                    <div className="icon-box-content">
                                        <p>Lorem ipsum dolor sit amet consectetuer adipiscing elit sed diam lorem ipsum amet.</p>
                                    </div>
                                    <div className="icon-box-link"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Read more</a></div>
                                </div>
                            </div>

                            <div className="col-lg-3 col-md-6">
                                <div className="icon-box text-center">
                                    <div className="icon-box-icon"><span className="bi bi-hdd-rack"></span></div>
                                    <div className="icon-box-title">
                                        <h6>User Experience</h6>
                                    </div>
                                    <div className="icon-box-content">
                                        <p>Lorem ipsum dolor sit amet consectetuer adipiscing elit sed diam lorem ipsum amet.</p>
                                    </div>
                                    <div className="icon-box-link"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Read more</a></div>
                                </div>
                            </div>

                            <div className="col-lg-3 col-md-6">
                                <div className="icon-box text-center">
                                    <div className="icon-box-icon"><span className="bi bi-display"></span></div>
                                    <div className="icon-box-title">
                                        <h6>Fully Responsive</h6>
                                    </div>
                                    <div className="icon-box-content">
                                        <p>Lorem ipsum dolor sit amet consectetuer adipiscing elit sed diam lorem ipsum amet.</p>
                                    </div>
                                    <div className="icon-box-link"><a href="https://offsetcode.com/themes/boomerang/1.3.1/#">Read more</a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* About end */}

                {/* portfolio  */}
                <section className="module p-b-0">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6 m-auto text-center">
                                <h1>Digital Design.</h1>
                                <p className="lead">
                                    See how your users experience your website in realtime or view
                                    trends to see any changes in performance over time.
                                </p>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <div
                                    className="space"
                                    data-my="40px"
                                    style={{ marginTop: "40px" }}
                                ></div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <ul className="filters serif">
                                    <li>
                                        <a className="current" href="#" data-filter="*">
                                            All
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" data-filter=".branding">
                                            Branding
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" data-filter=".digital">
                                            Digital
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" data-filter=".packaging">
                                            Packaging
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="container-fluid">
                        <div
                            className="row row-portfolio"
                            data-columns="3"
                            style={{ position: "relative", height: "900.656px" }}
                        >
                            <div className="grid-sizer"></div>

                            {[
                                {
                                    category: "branding",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/1.jpg",
                                    title: "Solave Cleanser",
                                    subtitle: "Digital",
                                    left: "0px",
                                    top: "0px",
                                },
                                {
                                    category: "digital",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/4.jpg",
                                    title: "Monochrome",
                                    subtitle: "Branding",
                                    left: "450.328px",
                                    top: "0px",
                                },
                                {
                                    category: "packaging",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/3.jpg",
                                    title: "Ellie Cashman",
                                    subtitle: "Packaging",
                                    left: "900.656px",
                                    top: "0px",
                                },
                                {
                                    category: "branding",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/6.jpg",
                                    title: "White Sleeve",
                                    subtitle: "Digital",
                                    left: "0px",
                                    top: "450.328px",
                                },
                                {
                                    category: "digital",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/5.jpg",
                                    title: "Classic Socks",
                                    subtitle: "Branding",
                                    left: "450.328px",
                                    top: "450.328px",
                                },
                                {
                                    category: "packaging",
                                    img: "https://offsetcode.com/themes/boomerang/1.3.1/assets/images/portfolio/2.jpg",
                                    title: "Expirience",
                                    subtitle: "Packaging",
                                    left: "900.656px",
                                    top: "450.328px",
                                },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className={`portfolio-item ${item.category}`}
                                    style={{ position: "absolute", left: item.left, top: item.top }}
                                >
                                    <div className="portfolio-item-wrapper">
                                        <div className="portfolio-item-img">
                                            <img src={item.img} alt={item.title} />
                                        </div>
                                        <div className="portfolio-item-caption">
                                            <h6 className="portfolio-item-title">{item.title}</h6>
                                            <span className="portfolio-item-subtitle serif">
                                                {item.subtitle}
                                            </span>
                                        </div>
                                        <a
                                            className="portfolio-item-link"
                                            href="https://offsetcode.com/themes/boomerang/1.3.1/portfolio-single-1.html"
                                        ></a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                {/* portfolio end  */}


                {/* testimonials start */}
                {/* <section
      className="module parallax"
      data-background="assets/images/module-12.jpg"
      data-overlay="0.5"
      style={{
        backgroundImage: "url('https://offsetcode.com/themes/boomerang/1.3.1/assets/images/module-12.jpg')",
        position: "relative",
        zIndex: 0,
      }}
    >
      <div className="overlay-background" style={{ opacity: 0.5 }}></div>

      <div className="container">
      
        <div className="row">
          <div className="col-md-12">
            <div className="space m-b-50"></div>
          </div>
        </div>

        
        <div className="row">
          <div className="col-md-12">
            <div className="review-slides">
              {testimonials.map((t, i) => (
                <div className="review" key={i}>
                  <div className="review-icons">
                    <img src={t.img} alt={t.author} />
                  </div>
                  <div className="review-content">
                    <blockquote>
                      <p dangerouslySetInnerHTML={{ __html: t.quote.replace(/\n/g, "<br>") }}></p>
                      <footer className="blockquote-footer">{t.author}</footer>
                    </blockquote>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="space m-b-50"></div>
          </div>
        </div>
      </div>
            </section> */}
                {/* testimonials end  */}


                {/* clients start  */}
                <section className="module bg-gray p-t-0 p-b-40">
                    <div className="container">
                        <div className="space" style={{ marginTop: "-60px" }}></div>

                        <div className="row">
                            {/* Starter */}
                            <div className="col-md-4 pricing-wrapper">
                                <div className="pricing-header">
                                    <div className="pricing-icon">
                                        <i className="bi bi-pencil"></i>
                                    </div>
                                    <div className="pricing-title">Starter</div>
                                </div>
                                <div className="pricing-price">Free</div>
                                <div className="pricing-body">
                                    <p>
                                        Map where your photos<br />
                                        were taken and discover local<br />
                                        points of interest.
                                    </p>
                                </div>
                                <div className="pricing-footer">
                                    <a
                                        className="btn btn-circle btn-brand"
                                        href="https://offsetcode.com/themes/boomerang/1.3.1/#"
                                    >
                                        Download
                                    </a>
                                </div>
                            </div>

                            {/* Standard */}
                            <div className="col-md-4 pricing-wrapper pricing-popular">
                                <div className="pricing-header">
                                    <div className="pricing-icon">
                                        <i className="bi bi-pin-angle"></i>
                                    </div>
                                    <div className="pricing-title">Standard</div>
                                </div>
                                <div className="pricing-price">
                                    <span>$</span>45
                                </div>
                                <div className="pricing-body">
                                    <p>
                                        Map where your photos<br />
                                        were taken and discover local<br />
                                        points of interest.
                                    </p>
                                </div>
                                <div className="pricing-footer">
                                    <a
                                        className="btn btn-circle btn-brand"
                                        href="https://offsetcode.com/themes/boomerang/1.3.1/#"
                                    >
                                        Download
                                    </a>
                                </div>
                            </div>

                            {/* Professional */}
                            <div className="col-md-4 pricing-wrapper pricing-popular">
                                <div className="pricing-header">
                                    <div className="pricing-icon">
                                        <i className="bi bi-pen"></i>
                                    </div>
                                    <div className="pricing-title">Professional</div>
                                </div>
                                <div className="pricing-price">
                                    <span>$</span>69
                                </div>
                                <div className="pricing-body">
                                    <p>
                                        Map where your photos<br />
                                        were taken and discover local<br />
                                        points of interest.
                                    </p>
                                </div>
                                <div className="pricing-footer">
                                    <a
                                        className="btn btn-circle btn-brand"
                                        href="https://offsetcode.com/themes/boomerang/1.3.1/#"
                                    >
                                        Download
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Clients Carousel (static image list for now) */}
                        <div className="row">
                            <div className="col-md-10 m-auto">
                                <div className="clients-carousel d-flex gap-5">
                                    <div className="client">
                                        <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/clients/2.png" alt="Client 1" />
                                    </div>
                                    <div className="client">
                                        <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/clients/3.png" alt="Client 2" />
                                    </div>
                                    <div className="client">
                                        <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/clients/4.png" alt="Client 3" />
                                    </div>
                                    <div className="client">
                                        <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/clients/5.png" alt="Client 4" />
                                    </div>
                                    <div className="client">
                                        <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/clients/6.png" alt="Client 4" />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* clients end  */}

                {/* articles start  */}
                <section className="module">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6 m-auto text-center">
                                <h1>Latest articles.</h1>
                                <p className="lead">
                                    See how your users experience your website in realtime or view trends to see any changes in performance over time.
                                </p>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <div className="space" data-my="60px" style={{ marginTop: "60px" }}></div>
                            </div>
                        </div>

                        <div
                            className="row row-post-masonry"
                            style={{ position: "relative", height: "499.047px" }}
                        >

                            <div
                                className="col-md-4 post-item"
                                style={{ position: "absolute", left: "0px", top: "0px" }}
                            >
                                <article className="post">
                                    <div className="post-preview">
                                        <a href="#">
                                            <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/blog/1.jpg" alt="" />
                                        </a>
                                    </div>
                                    <div className="post-wrapper">
                                        <div className="post-header">
                                            <h2 className="post-title">
                                                <a href="blog-single.html">Bluetooth Speaker</a>
                                            </h2>
                                        </div>
                                        <div className="post-content">
                                            <p>
                                                See how your users experience your website in realtime or
                                                view trends to see any changes in performance over time.
                                            </p>
                                            <p>
                                                <a href="#">Read more</a>
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            </div>


                            <div
                                className="col-md-4 post-item"
                                style={{ position: "absolute", left: "380px", top: "0px" }}
                            >
                                <article className="post">
                                    <div className="post-preview">
                                        <a href="#">
                                            <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/blog/5.jpg" alt="" />
                                        </a>
                                    </div>
                                    <div className="post-wrapper">
                                        <div className="post-header">
                                            <h2 className="post-title">
                                                <a href="blog-single.html">Minimalist Chandelier</a>
                                            </h2>
                                        </div>
                                        <div className="post-content">
                                            <p>
                                                See how your users experience your website in realtime or
                                                view trends to see any changes in performance over time.
                                            </p>
                                            <p>
                                                <a href="#">Read more</a>
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            </div>


                            <div
                                className="col-md-4 post-item"
                                style={{ position: "absolute", left: "760px", top: "0px" }}
                            >
                                <article className="post">
                                    <div className="post-preview">
                                        <a href="#">
                                            <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/blog/3.jpg" alt="" />
                                        </a>
                                    </div>
                                    <div className="post-wrapper">
                                        <div className="post-header">
                                            <h2 className="post-title">
                                                <a href="blog-single.html">Standard Shape</a>
                                            </h2>
                                        </div>
                                        <div className="post-content">
                                            <p>
                                                See how your users experience your website in realtime or
                                                view trends to see any changes in performance over time.
                                            </p>
                                            <p>
                                                <a href="#">Read more</a>
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>
                {/* articles end  */}


                {/* counter start  */}
                <section className="module bg-gray p-b-0">
                    <div className="container">
                        <div className="row">

                            <div className="col-md-3">
                                <div className="counter">
                                    <div className="counter-icon">
                                        <span className="bi bi-lightning-charge "></span>
                                    </div>
                                    <div className="counter-number">
                                        <h6>
                                            <strong className="counter-timer" data-from="0" data-to="1538">
                                                1538
                                            </strong>
                                        </h6>
                                    </div>
                                    <div className="counter-title">Happy Clients</div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="counter">
                                    <div className="counter-icon">
                                        <span className="bi bi-controller"></span>
                                    </div>
                                    <div className="counter-number">
                                        <h6>
                                            <strong className="counter-timer" data-from="0" data-to="2124">
                                                2124
                                            </strong>
                                        </h6>
                                    </div>
                                    <div className="counter-title">Total downloads</div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="counter">
                                    <div className="counter-icon">
                                        <span className="bi bi-fire"></span>
                                    </div>
                                    <div className="counter-number">
                                        <h6>
                                            <strong className="counter-timer" data-from="0" data-to="3128">
                                                3128
                                            </strong>
                                        </h6>
                                    </div>
                                    <div className="counter-title">Awards Won</div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="counter">
                                    <div className="counter-icon">
                                        <span className="bi bi-gem"></span>
                                    </div>
                                    <div className="counter-number">
                                        <h6>
                                            <strong className="counter-timer" data-from="0" data-to="9534">
                                                9534
                                            </strong>
                                        </h6>
                                    </div>
                                    <div className="counter-title">Theme Users</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
                {/* counter end  */}


                {/* img  */}
                {/* <!-- Image--> */}
                <section className="module no-gutters p-0">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-md-12"><img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/module-18.jpg" alt="" /></div>
                        </div>
                    </div>
                </section>
                {/* <!-- Image end--> */}

                {/* footer  */}
                <footer className="footer">
                    <div className="footer-widgets">
                        <div className="container">
                            <div className="row">

                                {/* About Us */}
                                <div className="col-md-3">
                                    <aside className="widget widget-text">
                                        <div className="widget-title">
                                            <h6>About Us</h6>
                                        </div>
                                        <div className="textwidget">
                                            <p>
                                                Map where your photos were taken and discover local points
                                                of interest. Map where your photos.
                                            </p>
                                            <ul className="social-icons">
                                                <li>
                                                    <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                        <i className="fab fa-instagram"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                        <i className="fab fa-facebook-f"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                        <i className="fab fa-pinterest-p"></i>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </aside>
                                </div>

                                {/* Recent Posts */}
                                <div className="col-md-3">
                                    <aside className="widget widget-recent-entries">
                                        <div className="widget-title">
                                            <h6>Recent Posts</h6>
                                        </div>
                                        <ul>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    Map where your photos were taken and discover local points.
                                                </a>
                                                <span className="post-date">May 8, 2018</span>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    Map where your photos were taken and discover local points.
                                                </a>
                                                <span className="post-date">April 7, 2018</span>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    Map where your photos were taken and discover local points.
                                                </a>
                                                <span className="post-date">September 7, 2018</span>
                                            </li>
                                        </ul>
                                    </aside>
                                </div>

                                {/* Portfolio */}
                                <div className="col-md-3">
                                    <aside className="widget widget-recent-works">
                                        <div className="widget-title">
                                            <h6>Portfolio</h6>
                                        </div>
                                        <ul>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/1.jpg" alt="" />
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/2.jpg" alt="" />
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/3.jpg" alt="" />
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/4.jpg" alt="" />
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/5.jpg" alt="" />
                                                </a>
                                            </li>
                                            <li>
                                                <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                    <img src="https://offsetcode.com/themes/boomerang/1.3.1/assets/images/widgets/6.jpg" alt="" />
                                                </a>
                                            </li>
                                        </ul>
                                    </aside>
                                </div>

                                {/* Contact */}
                                <div className="col-md-3">
                                    <aside className="widget twitter-feed-widget">
                                        <div className="widget-title">
                                            <h6>Contact</h6>
                                        </div>
                                        <div className="textwidget">
                                            <p>
                                                Location: 12 London Avenue, Suite 18<br />
                                                E-mail: support@theme.com<br />
                                                Phone: 8 800 123 4567<br />
                                            </p>
                                        </div>
                                    </aside>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="footer-bar">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="copyright">
                                        <p>
                                            © 2018 Boomerang, All Rights Reserved. Design with love by{" "}
                                            <a href="https://offsetcode.com/themes/boomerang/1.3.1/#">
                                                2theme
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </footer>
                {/* footer end */}
            </div>
            {/* wrapper end  */}
        </>
    )
}

export default App;
