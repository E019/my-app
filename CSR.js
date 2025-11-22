function CSR() {
    const initiatives = [
        {
            title: 'Teacher Leadership',
            description:
                'Empowering teachers to take the lead and reimagine their classrooms.'
        },
        {
            title: 'Personalised Coaching Structures',
            description:
                'Extending on-ground support ecosystem for teachers.'
        },
        {
            title: 'Caring for Community',
            description:
                'Initiating 48 Learning Circles, benefiting children by improving their foundational learning.'
        },
        {
            title: 'Making Teaching Aspirational',
            description:
                'Fostering a belief in the potential of teaching, particularly through direct engagement with students.'
        }
    ];

    return (
        <>

            {/* Image */}
            <div className="container-fluid p-0">
                <img
                    src="https://maxfinancialservices.com/static/uploads/allbanner/allbanner6a26fb6b0f64f7065be3ede4ce9b8723.jpg"
                    className="img-fluid w-100"
                    alt="About Us"
                />
            </div>

            {/* About */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="card border-0 shadow-sm p-4" style={{ background: "linear-gradient(to right, #fff, #f8fbff)" }}>
                        <h2 className="text-center text-dark fw-bold mb-3">
                            Corporate Social Responsibilty
                        </h2>
                        <p className="text-muted text-center" style={{ lineHeight: "1.8" }}>
                            Launched in 2008, Max India Foundation (MIF) represents the Max Group’s social responsibility efforts. It is focused on creating opportunities by empowering children through education and sustainable livelihood skills, covering the following areas:
                        </p>
                    </div>
                </div>
            </section>


            <div className="container py-5" style={{ background: 'linear-gradient(to bottom right, #f0f8ff, #fff5eb)' }}>
                <div className="row g-4">
                    {initiatives.map((item, index) => (
                        <div className="col-md-6 col-lg-3" key={index}>
                            <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-3">
                                <div className="card-body">
                                    <h5 className="card-title fw-semibold text-dark mb-3">{item.title}</h5>
                                    <p className="card-text text-muted small">{item.description}</p>
                                    <div className="mx-auto mt-3" style={{ width: '40px', height: '2px', backgroundColor: '#002D72' }}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="text-center mt-5">
                    <p className="text-secondary small">
                        MIF’s most recent initiative is <span className="fw-bold text-primary">Social Emotional Ethical (SEE) Learning</span> – a K-to-12 education program to provide high quality, easy-to-use curricular and a comprehensive framework for educators and students for their holistic development.
                    </p>
                </div>
            </div>






        </>
    )
}
export default CSR;
