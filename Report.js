function Report() {
    return (
        <>

            {/* report list */}
            <div className="container py-5">
                {/* Heading */}
                <h2 className="text-center fw-bold mb-4" style={{ color: "#333" }}>
                    Investor Relations
                </h2>

                {/* Bootstrap Nav Tabs */}
                <ul className="nav nav-tabs justify-content-center mb-4" id="reportTabs" role="tablist">
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link active"
                            id="financial-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#financial"
                            type="button"
                            role="tab"
                        >
                            Financial Reports
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link"
                            id="shareholder-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#shareholder"
                            type="button"
                            role="tab"
                        >
                            Shareholder
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link"
                            id="disclosures-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#disclosures"
                            type="button"
                            role="tab"
                        >
                            Disclosures
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link"
                            id="postal-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#postal"
                            type="button"
                            role="tab"
                        >
                            Postal Ballot Notice
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link"
                            id="policies-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#policies"
                            type="button"
                            role="tab"
                        >
                            Corporate Policies
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className="nav-link"
                            id="related-tab"
                            data-bs-toggle="tab"
                            data-bs-target="#related"
                            type="button"
                            role="tab"
                        >
                            Related Party
                        </button>
                    </li>
                </ul>

                {/* Tab Content */}
                <div className="tab-content" id="reportTabsContent">
                    {/* Financial Reports */}
                    <div className="tab-pane fade show active" id="financial" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">Annual Reports</li>
                                    <li className="list-group-item">Quarterly Results</li>
                                    <li className="list-group-item">Investor Presentation</li>
                                    <li className="list-group-item">AGM / EGM Notice</li>
                                    <li className="list-group-item">Annual Return</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <select className="form-select w-auto mb-3 border-warning">
                                    <option>Select Year</option>
                                    <option>2025</option>
                                    <option>2024</option>
                                    <option>2023</option>
                                </select>
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        ANNUAL REPORT 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                    <div className="list-group-item d-flex justify-content-between">
                                        ANNUAL REPORT 2024 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Shareholder */}
                    <div className="tab-pane fade" id="shareholder" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">Shareholding Pattern</li>
                                    <li className="list-group-item">Dividend Information</li>
                                    <li className="list-group-item">Unclaimed Dividends</li>
                                    <li className="list-group-item">Nodal Officer Details</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        Shareholding Pattern Q2 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                    <div className="list-group-item d-flex justify-content-between">
                                        Dividend Report 2024 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Disclosures */}
                    <div className="tab-pane fade" id="disclosures" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">Regulation 30 Disclosures</li>
                                    <li className="list-group-item">Related Party Transactions</li>
                                    <li className="list-group-item">Subsidiary Information</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        Disclosure FY2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                    <div className="list-group-item d-flex justify-content-between">
                                        RPT Disclosure 2024 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Postal Ballot */}
                    <div className="tab-pane fade" id="postal" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">Postal Ballot Notice</li>
                                    <li className="list-group-item">Postal Ballot Result</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        Postal Ballot Notice 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Corporate Policies */}
                    <div className="tab-pane fade" id="policies" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">CSR Policy</li>
                                    <li className="list-group-item">Code of Conduct</li>
                                    <li className="list-group-item">Whistle Blower Policy</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        CSR Policy 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                    <div className="list-group-item d-flex justify-content-between">
                                        Code of Conduct <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Party */}
                    <div className="tab-pane fade" id="related" role="tabpanel">
                        <div className="row">
                            <div className="col-md-4">
                                <ul className="list-group mb-3">
                                    <li className="list-group-item active">Related Party Policy</li>
                                    <li className="list-group-item">RPT Disclosure 2025</li>
                                </ul>
                            </div>
                            <div className="col-md-8">
                                <div className="list-group">
                                    <div className="list-group-item d-flex justify-content-between">
                                        Related Party Policy 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                    <div className="list-group-item d-flex justify-content-between">
                                        RPT Disclosure 2025 <i className="bi bi-download text-secondary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>
    )
}
export default Report;