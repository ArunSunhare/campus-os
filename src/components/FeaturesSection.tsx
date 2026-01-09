const FeaturesSection = () => {
  const platformFeatures = [
    "Smart Admissions Management",
    "Student Information System (SIS)",
    "Academic & Curriculum Planning",
    "Examination & Results Automation",
    "Attendance & Discipline Tracking",
    "Learning Management System (LMS)",
    "Fee & Finance Management",
    "Hostel, Transport & Asset Management",
    "Placement & Career Services",
    "Alumni & Community Engagement",
  ];

  const trustFeatures = [
    "Real-Time Dashboards for every department",
    "AI-Powered Workflows that automate repetitive tasks",
    "Cross-Functional Analytics for smarter decisions",
    "Unified Data Engine replacing fragmented systems",
    "Mobile-First Experience for students, staff, and parents",
    "Secure & Scalable Cloud Architecture",
    "AI Insights you won't get from traditional ERPs",
  ];

  const aiFeatures = [
    "Improve enrollment rates with AI recommendations",
    "Reduce operational overhead with automated workflows",
    "Monitor performance using real-time analytics",
    "Forecast trends using AI-driven insights",
    "Enhance collaboration across departments",
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* One Platform Section */}
        <div className="section-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h2 className="section-title">One Platform. One Lifecycle. Endless Possibilities.</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Campus OS covers the complete student lifecycle, delivering:
          </p>
          <ul className="feature-list text-sm space-y-1">
            {platformFeatures.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-primary font-medium italic">
            All modules integrated, synchronized, and available in real time.
          </p>
        </div>

        {/* Why Institutions Trust Section */}
        <div className="section-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="section-title">Why Institutions Trust AKC Campus OS</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Legacy ERPs show data. We deliver intelligence.
          </p>
          <ul className="feature-list text-sm space-y-1">
            {trustFeatures.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* AI Powered Section */}
        <div className="section-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="section-title">Your Campus, Powered by AI</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Campus OS brings intelligent automation and predictive insights, enabling institutions to:
          </p>
          <ul className="feature-list text-sm space-y-1">
            {aiFeatures.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* Reimagine Education Section */}
        <div className="section-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h2 className="text-xl font-bold text-secondary mb-3">
            Reimagine Education Management
          </h2>
          <p className="text-sm text-foreground/90 mb-4">
            From Admissions to Alumni, manage the entire student journey on one unified, 
            intelligent platform. Eliminate data silos, replace disconnected tools, and 
            unlock real-time insights with AI-powered workflows built for modern campuses.
          </p>
          
          <h3 className="text-lg font-bold text-secondary mt-6 mb-2">
            NAAC/NEP/UGC Compliance Made Simple.
          </h3>
          <p className="text-sm text-foreground/90">
            Automated audit-ready reporting, centralized records management, and 
            version-controlled syllabuses. Streamline compliance without the manual overhead. 
            One-click reports for inspection teams.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
