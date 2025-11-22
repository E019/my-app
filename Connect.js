function Connect() {
    return (
        <>



            {/* Image */}
            <div className="container-fluid p-0">
                <img
                    src="https://maxfinancialservices.com/static/uploads/allbanner/allbanner65a9137cb7cc16fe460cfe7ad7caf6a3.jpg"
                    className="img-fluid w-100"
                    alt="About Us"
                />
            </div>

            {/* Intro Section */}
            <section
                className="py-5 text-center"
                style={{
                    background: "linear-gradient(to right, #fffaf3, #f8fbff)",
                }}
            >
                <div className="container">
                    <div
                        className="card border-0 shadow-sm p-4 mx-auto"
                        style={{
                            maxWidth: "700px",
                            background: "linear-gradient(145deg, #ffffff, #f1f7ff)",
                            borderRadius: "16px",
                        }}
                    >
                        <h2 className="fw-bold mb-3" style={{ color: "#f97316" }}>
                            Contact Us
                        </h2>
                        <p className="text-muted" style={{ lineHeight: "1.8" }}>
                            We believe in our strengths to create measurable impact for
                            underprivileged local communities.
                        </p>
                    </div>
                </div>
            </section>

            {/* Investor Relations Accordion */}
            <div
                className="container py-5"
                style={{
                    maxWidth: "900px",
                    background: "linear-gradient(to bottom, #ffffff, #fff8f3)",
                    borderRadius: "16px",
                    boxShadow: "0 0 25px rgba(249,115,22,0.1)",
                }}
            >
                <h2 className="text-center fw-bold mb-5" style={{ color: "#f97316" }}>
                    Investor Relations
                </h2>

                <div className="accordion" id="reportAccordion">
                    {/* Investor Relations */}
                    <div className="accordion-item border-0 shadow-sm mb-3 rounded-3">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button rounded-3 fw-semibold"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#collapseOne"
                                style={{
                                    backgroundColor: "#fff4eb",
                                    color: "#f97316",
                                    borderRadius: "12px",
                                }}
                            >
                                Investor Relations
                            </button>
                        </h2>
                        <div
                            id="collapseOne"
                            className="accordion-collapse collapse show"
                            data-bs-parent="#reportAccordion"
                        >
                            <div className="accordion-body">
                                <p className="mb-0">
                                    <strong>MAX FINANCIAL SERVICES LIMITED</strong>
                                    <br />
                                    L21, Max Towers, Plot No. C-001/A/1 Sector – 16B,
                                    <br />
                                    Noida-201301, Uttar Pradesh
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Office Info */}
                    <div className="accordion-item border-0 shadow-sm mb-4 rounded-3">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed rounded-3 fw-semibold"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#collapseTwo"
                                style={{
                                    backgroundColor: "#fff4eb",
                                    color: "#f97316",
                                    borderRadius: "12px",
                                }}
                            >
                                Office Info
                            </button>
                        </h2>
                        <div
                            id="collapseTwo"
                            className="accordion-collapse collapse"
                            data-bs-parent="#reportAccordion"
                        >
                            <div className="accordion-body">
                                <p>
                                    Corporate Office: Max House, Okhla Phase 3, New Delhi
                                    <br />
                                    Contact: +91-11-12345678
                                    <br />
                                    Email: info@maxgroup.com
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form (outside accordion) */}
                <div
                    className="card border-0 shadow-sm p-4 mt-5"
                    style={{
                        borderRadius: "16px",
                        background: "linear-gradient(145deg, #ffffff, #fff4eb)",
                    }}
                >
                    <h4 className="fw-bold text-center mb-4" style={{ color: "#f97316" }}>
                        Your Details
                    </h4>

                    <form className="mt-3">
                        <div className="row mb-3">
                            <div className="col-md-6 mb-3 mb-md-0">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="First Name*"
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Last Name*"
                                />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-6 mb-3 mb-md-0">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email*"
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Mobile No"
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <textarea
                                className="form-control"
                                rows="4"
                                placeholder="Write Your Comments"
                            ></textarea>
                        </div>

                        <div className="text-center">
                            <button
                                type="submit"
                                className="btn px-4 py-2"
                                style={{
                                    background: "linear-gradient(to right, #f97316, #fb923c)",
                                    color: "white",
                                    borderRadius: "25px",
                                    boxShadow: "0 3px 10px rgba(249,115,22,0.3)",
                                }}
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>


        </>
    )
}
export default Connect;