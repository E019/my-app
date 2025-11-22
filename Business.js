function Business() {
    return (
        <>

            {/* Image */}
            <div className="container-fluid p-0">
                <img
                    src="https://maxfinancialservices.com/static/uploads/allbanner/allbanner0644283c276aa6b4a030a43d8e3a168e.jpg"
                    className="img-fluid w-100"
                    alt="About Us"
                />
            </div>
            {/* section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="card border-0 shadow-sm p-4" style={{ background: "linear-gradient(to right, #fff, #f8fbff)" }}>
                        <h2 className="text-center text-primary fw-bold mb-3">
                            Max Life Pension Fund Management
                        </h2>
                        <p className="text-muted text-center" style={{ lineHeight: "1.8" }}>
                            Max Life Pension Fund Management Limited(“Max Life PFM”), a wholly owned subsidiary of our Company, holds both Pension Fund Management (PFM) and Point of Presence (PoP) licenses under the National Pension System (NPS) architecture from the Pension Fund Regulatory and Development Authority (PFRDA).

                            Being a licensed PoP, Max Life PFM can distribute NPS accounts in both retail and corporate NPS segments and can provide servicing to public at large. The financial year 2023-24 marked Max Life PFM’s first full financial year of operations, during which it achieved an AUM of `576 Cr and a PFM subscriber base of 19,602. This performance demonstrates its strong financial management and growing market presence.
                            Being the first Touch point for individuals who wish to enrol in NPS or manage their existing accounts, the PoP provide assistance and guidance through the entire process, from initial registration to future transactions. It aims at ensuring a seamless and efficient experience for individuals looking to secure their retirement through the NPS. Max Life PFM envisions to be a digitally admired POP by simplifying customer experience
                        </p>
                    </div>
                </div>
            </section>
            <div className="container-fluid py-5" style={{ backgroundColor: "#fdf3ee" }}>
                <div className="container text-center">
                    {/* Heading */}
                    <h3 className="fw-bold mb-4" style={{ color: "#003366" }}>
                        INVESTMENT PHILOSOPHY
                    </h3>

                    {/* Content */}
                    <div className="text-start mx-auto" style={{ maxWidth: "900px" }}>
                        <ol className="fs-5" style={{ lineHeight: "1.8" }}>
                            <li>
                                The investment philosophy of Max Life Pension Fund Management Ltd
                                aims to maximize risk adjusted returns on a consistent and
                                long-term basis. The overall investment strategy adheres to
                                guidelines as released by PFRDA.
                            </li>
                            <li className="mt-3">
                                Our focus is on generating adequate returns on subscriber
                                investments while complying with norms pertaining to overall
                                ‘Risk management’, ‘Compliance and Corporate Governance’,
                                ‘Conflict of Interest’ and all other required protocols.
                            </li>
                            <li className="mt-3">
                                Investments across asset classes are made to maximize returns
                                while managing all market and portfolio related risks. Fixed
                                Income investments consider Interest rate risk, Credit risk and
                                Liquidity risk. Equity investments are made in stocks from the
                                pre-approved investment universe provided by PFRDA.
                            </li>
                        </ol>
                    </div>

                    {/* Button */}
                    <div className="mt-4">
                        <button
                            className="btn px-4 py-2 fw-semibold text-white"
                            style={{ backgroundColor: "#e86b06" }}
                        >
                            Max Life Pension Fund Management
                        </button>
                    </div>
                </div>
            </div>


        </>
    );
}

export default Business;
