
import { useParams } from "react-router-dom";
import React from "react";

function Aboutus() {
    const values = [
        {
            title: "Sevabhav",
            desc: "We encourage a culture of service and helpfulness so that our actions positively impact society. Our commitment to Seva defines and differentiates us.",
            footer: "Positive social Impact, Helpfulness, Culture of Service, Mindfulness",
            icon: "bi bi-hands" // Bootstrap Icon
        },
        {
            title: "Excellence",
            desc: "We gather the experts and the expertise to deliver the best solutions for life’s many moments of truth. We never settle for good enough.",
            footer: "Expertise, Dependability, Entrepreneurship, Business Performance",
            icon: "bi bi-award"
        },
        {
            title: "Credibility",
            desc: "We give you our word and we stand by it. No matter what. A “NO” uttered with the deepest conviction is better than a “YES” merely uttered to please, or worse, to avoid trouble. Our words are matched by our actions and behavior.",
            footer: "Transparency, Integrity, Respect, Governance",
            icon: "bi bi-shield-check"
        }
    ];
    return (
        <>
            {/* Image */}
            <div className="container-fluid p-0">
                <img
                    src="https://maxfinancialservices.com/static/uploads/allbanner/allbanner97cdacd32437077eb1d79100bb0271c0.jpg"
                    className="img-fluid w-100"
                    alt="About Us"
                />
            </div>
            {/* About */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="card border-0 shadow-sm p-4" style={{ background: "linear-gradient(to right, #fff, #f8fbff)" }}>
                        <h2 className="text-center text-dark fw-bold mb-3">
                            About Us
                        </h2>
                        <p className="text-muted text-center" style={{ lineHeight: "1.8" }}>
                            Max financial services Limited(MFSL) is part of India’s leading business conglomerate – the Max Group. Focused on Life Insurance, MFSL actively manages Axis Max Life Insurance Company Limited, India’s largest non-bank, private life insurance company. Axis Max Life Insurance is a Joint Venture between Max Financial Services Limited and Axis Bank Limite
                        </p>
                    </div>
                </div>
            </section>

            <div className="container py-5">
                <h2 className="text-center fw-bold mb-5">Our Core Values</h2>
                <div className="row g-4">
                    {values.map((val, index) => (
                        <div className="col-md-4" key={index}>
                            <div
                                className="card text-white h-100 shadow-lg"
                                style={{
                                    backgroundImage:
                                        "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')", // replace with your bg image
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    borderRadius: "12px"
                                }}
                            >
                                <div
                                    className="card-body d-flex flex-column"
                                    style={{ backgroundColor: "rgba(0,0,50,0.6)", borderRadius: "12px" }}
                                >
                                    <div className="mb-3">
                                        <i className={`${val.icon} fs-1`}></i>
                                    </div>
                                    <h4 className="card-title fw-bold">{val.title}</h4>
                                    <p className="card-text flex-grow-1">{val.desc}</p>
                                    <p className="small mt-3">{val.footer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* vision */}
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

        </>
    );
}

export default Aboutus;
