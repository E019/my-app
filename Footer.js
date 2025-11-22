function Footer() {
    return (
        <>
            {/* footer */}
            <footer className="footer bg-darkblue text-light pt-5 pb-3">
                <div className="container">
                    <div className="row">
                        {/* Logo + About */}
                        <div className="col-md-4 mb-4">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Max_Life_Insurance_logo.svg"
                                alt="Max Logo"
                                className="mb-3"
                                style={{ width: "180px" }}
                            />
                            <p>
                                Max Financial Services Limited (MFSL), a part of the Max Group,
                                is the holding company for Axis Max Life.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="col-md-3 mb-4">
                            <h6 className="fw-bold">Company</h6>
                            <ul className="list-unstyled">
                                <li><a href="#" className="footer-link">Company</a></li>
                                <li><a href="#" className="footer-link">Press release</a></li>
                                <li><a href="#" className="footer-link">Life At Max</a></li>
                            </ul>
                        </div>

                        {/* Career / Media */}
                        <div className="col-md-2 mb-4">
                            <h6 className="fw-bold">Career</h6>
                            <ul className="list-unstyled">
                                <li><a href="#" className="footer-link">Media</a></li>
                            </ul>
                        </div>

                        {/* Office Info */}
                        <div className="col-md-3 mb-4">
                            <h6 className="fw-bold">OFFICE INFO</h6>
                            <p>
                                📞 <a href="tel:+911149376000" className="footer-link">
                                    +911149376000
                                </a>
                            </p>
                            <p>
                                📍 MAX FINANCIAL SERVICES LIMITED, L21, Max Towers, Plot No. C-001/A/1
                                Sector – 16B, Noida-201301, Uttar Pradesh
                            </p>
                        </div>
                    </div>

                    <hr className="border-light" />
                    <p className="text-center small mb-0">
                        Copyright © 2023, MAX Financial Services. All Rights Reserved.
                    </p>
                </div>
            </footer>

        </>
    )
}
export default Footer;