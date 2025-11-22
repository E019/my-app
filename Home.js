import react from "react";
import './App.css';
import { Link } from "react-router-dom";

function Home() {
    const shoot = () => {
        console.log("Button clicked!");
    }
    return (
        <>



            <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>

                </div>
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="https://maxfinancialservices.com/static/uploads/allbanner/allbannerfa75ebe10c0306fcfe4570735192c4d7.jpg" class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://companies.naukri.com/maxlife-jobs/wp-content/uploads/sites/343/2014/03/banner2.jpg" class="d-block w-100" alt="..." />
                    </div>

                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="card border-0 shadow-sm p-4" style={{ background: "linear-gradient(to right, #fff, #f8fbff)" }}>
                        <h2 className="text-center text-primary fw-bold mb-3">
                            Axis Max Life Insurance
                        </h2>
                        <p className="text-muted text-center" style={{ lineHeight: "1.8" }}>
                            Axis Max Life is the material subsidiary of Max Financial Services Limited.
                            Axis Max Life – a part of the $5-Bn Max Group, an Indian multi business
                            corporation – is India’s fifth largest private life insurance company.
                            In FY 2024, Axis Life reported an Embedded Value (EV) of ₹19,494 crore.
                            The Operating Return on EV (RoEV) stood at 20.2%. The New Business Margin (NBM)
                            for FY2024 was 26.5% (at actual costs), and the Value of New Business (VNB) at
                            ₹1,973 crore (at actual costs), with an annual growth of 1% & a 2-year CAGR of ~14%.
                        </p>
                    </div>
                </div>
            </section>



            <section
                className="vision-mission-section text-white py-5"
                style={{
                    backgroundImage: "url('https://img.freepik.com/free-vector/dark-blue-gradient-background_78370-2078.jpg?semt=ais_incoming&w=740&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="container">
                    <div className="row text-center text-lg-start">
                        {/* Vision */}
                        <div className="col-lg-6 mb-4">
                            <h2 className="fw-bold">VISION</h2>
                            <p className="mt-3">
                                Axis Max Life Insurance has the vision 'To be the most admired life
                                insurance company by securing the financial future of our customers'.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="col-lg-6 mb-4">
                            <h2 className="fw-bold">MISSION</h2>
                            <p className="mt-3">
                                We are an honest life insurance company, committed to doing what is right.
                            </p>
                            <p>
                                We serve our customers through Long Term Savings, Protection and Retirement
                                Solutions, delivered by our high-quality Agency & Multi Channel Distribution
                                Partners.
                            </p>
                            <p>
                                We are a business with strong social relevance and contribute to Society by
                                supporting causes in health and well-being.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Overlay for dark effect */}
                <div
                    style={{
                        backgroundColor: "rgba(20, 31, 190, 0.6)",
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        zIndex: -1,
                    }}
                />
            </section>




            {/* list */}
            <section
                className="key-diff-section py-5"
                style={{ backgroundColor: "#fce1d5ff" }} // cream color
                id="insurance"
            >
                <div
                    className="container"
                    data-aos="fade-up"
                    data-aos-duration="1500"
                >
                    {/* Center Heading */}
                    <div className="h2-bb">
                        <h2 className="text-center fw-bold mb-4 text-blue">
                            KEY DIFFERENTIATORS
                        </h2>
                        <br />
                    </div>

                    {/* List */}
                    <div className="list-3b">
                        <ol className="li-2 text-lightblue">
                            <li>
                                Tailored product solutions designed to meet life-stage needs,
                                fostering long-term savings and protection.
                            </li>
                            <br />
                            <li>Largest E-commerce player in Indian Life Insurance industry.</li>
                            <br />
                            <li>
                                Superior performance on customer parameters - Death Claims Paid
                                Ratio- 99.70% (FY2024-25)
                            </li>
                            <br />
                            <li>
                                Superior investment performance across funds - Assets Under
                                Management (AUM) - ₹175,072 Cr. (FY 2024-25)
                            </li>
                            <br />
                            <li>
                                Driving business excellence through advanced digital and IT solutions.
                            </li>
                            <br />
                            <li>
                                Comprehensive risk management framework to address enterprise-wide
                                risks effectively.
                            </li>
                            <br />
                            <li>
                                Strong corporate governance and transparent reporting of business and
                                financial results.
                            </li>
                            <br />
                            <li>
                                Honored with the prestigious Laureate title by GPTW® Institute,
                                recognizing 10 consecutive years of being featured in “India’s Best
                                Companies to Work For” list.
                            </li>
                            <br />
                            <li>
                                Recognized among India's Best Workplaces for Diversity, Equity,
                                Inclusion, and Belonging (DEIB), Women, and Millennials by GPTW®
                                Institute.
                            </li>
                            <br />
                        </ol>
                    </div>

                    {/* Button INSIDE Section */}
                    <div className="text-center my-4">
                        <button
                            onClick={shoot}
                            className="btn btn-orange px-4 py-2 fw-bold"
                        >
                            www.Axismaxlife.com
                        </button>
                    </div>
                </div>
            </section>




        </>
    )
}
export default Home;