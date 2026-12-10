
import { Link } from "react-router-dom";
import { programs, IMAGES } from "@/data/content";

type ProgramDetail = {
  rationale: string;
  objective: string;
  beneficiaries: string[];
  activities: string[];
  outcomes: string[];
  indicators: string[];
};

const programDetails: Record<string, ProgramDetail> = {
  "reproductive-health": {
    rationale:
      "Adolescent girls, women and young mothers need access to accurate, understandable and respectful reproductive and maternal health information. Stigma, misinformation and barriers to health services can affect informed decision-making and timely care-seeking.",
    objective:
      "Improve reproductive and maternal health awareness, promote informed health-seeking behaviour and strengthen connections to appropriate health services.",
    beneficiaries: [
      "Adolescent girls and young women",
      "Pregnant women and young mothers",
      "Breastfeeding mothers",
      "Women from underserved households",
      "Families and community members",
    ],
    activities: [
      "Sexual and reproductive health education.",
      "Maternal health awareness, including antenatal and postnatal care.",
      "Family planning information and referrals to qualified health providers.",
      "Menstrual health and hygiene education.",
      "Newborn care, breastfeeding and maternal nutrition awareness.",
      "Community dialogues addressing harmful myths and stigma.",
      "Identification and referral to appropriate health services.",
    ],
    outcomes: [
      "Improved knowledge of reproductive and maternal health.",
      "Greater awareness of available health services and referral pathways.",
      "Improved understanding of safe motherhood and newborn care.",
      "Greater confidence in making informed health decisions.",
    ],
    indicators: [
      "Participants reached through health education.",
      "Health education sessions conducted.",
      "Changes in participant knowledge where assessed.",
      "Referrals made and followed up where consent is provided.",
    ],
  },

  "young-mothers-empowerment": {
    rationale:
      "Young motherhood can bring additional social, educational and economic pressures. Some young mothers experience stigma, interrupted education, limited livelihood opportunities and reduced access to supportive networks.",
    objective:
      "Strengthen the confidence, capabilities, leadership and social and economic participation of young mothers while supporting their wellbeing and their children's development.",
    beneficiaries: [
      "Teen mothers and young mothers",
      "Young women experiencing social and economic vulnerability",
      "Young mothers seeking to return to education or training",
      "Mothers requiring mentorship and community support",
    ],
    activities: [
      "Personal development, confidence-building and life skills.",
      "Peer mentorship and young mothers' support groups.",
      "Parenting and family wellbeing education.",
      "Financial literacy, savings and household budgeting.",
      "Digital and vocational skills development.",
      "Entrepreneurship and livelihood development.",
      "Education continuation and school re-entry referrals.",
      "Leadership development and community participation.",
    ],
    outcomes: [
      "Improved self-confidence and personal agency.",
      "Stronger peer and community support networks.",
      "Improved knowledge of parenting and family wellbeing.",
      "Increased access to education, training and livelihood opportunities.",
      "Greater participation in household and community decision-making.",
    ],
    indicators: [
      "Young mothers participating in programme activities.",
      "Participation in mentorship and peer support.",
      "Referrals to education or vocational opportunities.",
      "Participant feedback on confidence and life skills.",
    ],
  },

  "digital-skills": {
    rationale:
      "Digital technologies increasingly influence education, employment, entrepreneurship, communication and access to services. Women and young people without practical digital skills may be excluded from emerging opportunities.",
    objective:
      "Equip young mothers, women and underserved youth with practical digital competencies that improve access to information, education, entrepreneurship and employment opportunities.",
    beneficiaries: [
      "Young mothers and adolescent girls",
      "Women and youth from underserved communities",
      "Unemployed and underemployed young people",
      "Small business owners and aspiring entrepreneurs",
    ],
    activities: [
      "Basic computer literacy and digital device use.",
      "Microsoft Office and digital productivity tools.",
      "Internet research, email and professional communication.",
      "Digital marketing and social media management.",
      "Canva and digital content creation.",
      "Artificial intelligence tools for learning and business.",
      "Online safety, cybersecurity and responsible technology use.",
      "Online freelancing and remote-work readiness.",
      "Digital entrepreneurship and e-commerce awareness.",
    ],
    outcomes: [
      "Improved foundational and applied digital literacy.",
      "Increased confidence in using technology.",
      "Improved digital marketing and business productivity capabilities.",
      "Greater readiness to explore online work and entrepreneurship.",
      "Improved awareness of digital opportunities and online safety.",
    ],
    indicators: [
      "Participants enrolled and completing training.",
      "Participants demonstrating improved digital competencies.",
      "Practical digital projects completed.",
      "Digital portfolios or business pages developed.",
    ],
  },

  "vocational-skills": {
    rationale:
      "Many women and young mothers face barriers to stable income due to limited access to practical training, business development support and productive opportunities. Market-relevant vocational skills combined with entrepreneurship can create additional livelihood pathways.",
    objective:
      "Strengthen practical livelihood skills and entrepreneurial capacity among young mothers and women, enabling them to explore viable income-generating opportunities.",
    beneficiaries: [
      "Young mothers and women seeking livelihood opportunities",
      "Unemployed and underemployed youth",
      "Women interested in self-employment",
      "Existing micro and small business owners",
    ],
    activities: [
      "Vocational skills development based on local needs and market opportunities.",
      "Tailoring, fashion and garment-making where feasible.",
      "Hairdressing, beauty and personal care skills where feasible.",
      "Soap making and other practical production skills where feasible.",
      "Entrepreneurship and business development training.",
      "Financial literacy, budgeting and savings.",
      "Business planning, pricing and basic record keeping.",
      "Product development, marketing and customer relations.",
      "Mentorship and potential market linkages.",
    ],
    outcomes: [
      "Improved vocational and practical competencies.",
      "Increased entrepreneurial knowledge.",
      "Improved ability to identify livelihood opportunities.",
      "Greater readiness to establish or strengthen small businesses.",
      "Improved understanding of financial management and business sustainability.",
    ],
    indicators: [
      "Participants completing vocational training.",
      "Practical competencies demonstrated.",
      "Basic business plans developed.",
      "Participants progressing to self-employment or further opportunities.",
    ],
  },

  "psychosocial-support": {
    rationale:
      "Young mothers and vulnerable adolescent girls may experience isolation, stigma, discrimination, emotional distress and difficult social circumstances. Safe, supportive environments can help participants build resilience and access appropriate assistance.",
    objective:
      "Promote emotional wellbeing, resilience, positive social relationships and access to appropriate psychosocial and protection support.",
    beneficiaries: [
      "Teen mothers and young mothers",
      "Adolescent girls experiencing vulnerability",
      "Women affected by social exclusion or stigma",
      "Mothers requiring additional social support",
    ],
    activities: [
      "Facilitated peer support groups and safe-space discussions.",
      "Life skills and resilience development.",
      "Confidence-building and personal development.",
      "Positive parenting and family relationship awareness.",
      "First-line psychosocial support within staff and volunteer competencies.",
      "Referrals to qualified counselling and mental health providers.",
      "GBV awareness, child protection and safeguarding education.",
      "Community support and mentorship networks.",
    ],
    outcomes: [
      "Improved awareness of emotional wellbeing and available support.",
      "Stronger peer support and social connections.",
      "Improved confidence and resilience.",
      "Greater awareness of safeguarding and protection services.",
      "Improved access to appropriate psychosocial referrals.",
    ],
    indicators: [
      "Support and mentorship sessions conducted.",
      "Participants reached.",
      "Appropriate referrals made.",
      "Participant feedback on safety and usefulness of sessions.",
    ],
  },

  "community-outreach": {
    rationale:
      "Community-level challenges require responses that reach beyond formal institutions. Vulnerable households may have limited access to reliable information, appropriate support and connections to available services.",
    objective:
      "Strengthen community awareness, participation and access to information, resources and referral services through locally responsive outreach and partnerships.",
    beneficiaries: [
      "Vulnerable households",
      "Adolescent girls and young mothers",
      "Women and children in underserved communities",
      "Schools, community groups and local stakeholders",
    ],
    activities: [
      "Community needs identification and stakeholder consultations.",
      "Health, hygiene and social awareness campaigns.",
      "School and community-based menstrual health education.",
      "Community mobilization and household engagement.",
      "Distribution of essential support items when resources permit.",
      "Identification and referral of vulnerable individuals.",
      "Partnerships with health facilities, schools and community organizations.",
      "Community feedback, follow-up and learning activities.",
    ],
    outcomes: [
      "Improved community awareness of priority health and social issues.",
      "Stronger connections between vulnerable households and available services.",
      "Improved participation in community development initiatives.",
      "Stronger collaboration with local stakeholders.",
      "Better identification of community needs and support gaps.",
    ],
    indicators: [
      "Outreach activities conducted.",
      "Individuals and households reached.",
      "Community awareness sessions conducted.",
      "Institutional and community linkages established.",
    ],
  },
};

const implementationApproach = [
  {
    number: "01",
    title: "Listen to communities",
    description:
      "We engage women, girls, community members, local leaders and relevant institutions to understand needs, barriers and local priorities.",
  },
  {
    number: "02",
    title: "Design relevant interventions",
    description:
      "Activities are shaped around identified needs, participant circumstances, local opportunities and available resources.",
  },
  {
    number: "03",
    title: "Deliver practical support",
    description:
      "We use education, training, mentorship, outreach, awareness campaigns, partnerships and referrals.",
  },
  {
    number: "04",
    title: "Monitor and learn",
    description:
      "We document activities, participant feedback, progress and lessons to strengthen programme quality and accountability.",
  },
];

export default function Programs() {
  return (
    <main className="pt-20">
      {/* HERO */}
      <section className="relative py-24 md:py-28 px-4 overflow-hidden bg-charcoal">
        <img
          src={IMAGES.womenGroup}
          alt="Women and young mothers participating in community activities"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "#E8194A" }}
          >
            Our Programmes
          </p>

          <h1
            className="text-4xl md:text-6xl font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Creating Opportunities.
            <br />
            Transforming Lives.
          </h1>

          <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-9">
            MOCHO works to improve the wellbeing, dignity and socioeconomic
            opportunities of adolescent girls, young mothers, women and
            vulnerable families through integrated health education,
            empowerment, digital inclusion and community development.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/get-involved"
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-white"
              style={{ background: "#E8194A" }}
            >
              Partner With Us
            </Link>

            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-white border border-white/40 hover:bg-white/10 transition-all"
            >
              Support Our Programmes
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#E8194A" }}
          >
            Why Our Programmes Matter
          </p>

          <h2
            className="text-3xl md:text-4xl font-semibold text-charcoal leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Empowerment Requires More Than One Intervention
          </h2>

          <p className="text-mid leading-relaxed mb-5">
            Adolescent girls, young mothers and women experiencing vulnerability
            often face interconnected challenges involving health, education,
            social inclusion, digital access and economic opportunities.
          </p>

          <p className="text-mid leading-relaxed">
            MOCHO connects health awareness, psychosocial support, practical
            skills, entrepreneurship and community engagement to respond to
            these challenges. Our interventions are shaped by community
            priorities and the resources available for implementation.
          </p>
        </div>
      </section>

      {/* PROGRAMME PORTFOLIO */}
      <section className="py-20 px-4 bg-subtle">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Our Programme Portfolio
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-charcoal mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Six Connected Pathways to Empowerment
            </h2>

            <p className="text-mid leading-relaxed">
              Explore the areas through which MOCHO seeks to improve health,
              strengthen capabilities and expand opportunities for women,
              girls and underserved communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {programs.map((prog, index) => {
              const detail = programDetails[prog.id];

              if (!detail) {
                return (
                  <article
                    key={prog.id}
                    className="bg-white rounded-2xl p-7 border border-gray-100"
                  >
                    <h3 className="text-xl font-semibold text-charcoal mb-3">
                      {prog.title}
                    </h3>
                    <p className="text-sm text-mid leading-relaxed">
                      {prog.description}
                    </p>
                  </article>
                );
              }

              return (
                <article
                  key={prog.id}
                  id={prog.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="h-52 overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6 md:p-7">
                    <p
                      className="text-xs font-semibold uppercase tracking-widest mb-3"
                      style={{ color: "#E8194A" }}
                    >
                      Programme {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3
                      className="text-xl md:text-2xl font-semibold text-charcoal mb-4"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {prog.title}
                    </h3>

                    <p className="text-sm text-mid leading-relaxed mb-5">
                      {prog.description}
                    </p>

                    <details className="group border-t border-gray-100 pt-4">
                      <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-semibold text-sm text-charcoal">
                        <span>Explore programme details</span>
                        <span
                          className="text-xl font-normal transition-transform group-open:rotate-45"
                          style={{ color: "#E8194A" }}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </summary>

                      <div className="pt-6 space-y-6">
                        <div>
                          <h4 className="font-semibold text-charcoal mb-2">
                            Why this programme matters
                          </h4>
                          <p className="text-sm text-mid leading-relaxed">
                            {detail.rationale}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-charcoal mb-2">
                            Our objective
                          </h4>
                          <p className="text-sm text-mid leading-relaxed">
                            {detail.objective}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-charcoal mb-3">
                            Who we serve
                          </h4>
                          <ul className="space-y-2">
                            {detail.beneficiaries.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-sm text-mid leading-relaxed"
                              >
                                <span style={{ color: "#E8194A" }}>•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-charcoal mb-3">
                            Key activities
                          </h4>
                          <ul className="space-y-2">
                            {detail.activities.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-sm text-mid leading-relaxed"
                              >
                                <span
                                  className="font-bold"
                                  style={{ color: "#E8194A" }}
                                >
                                  ✓
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-charcoal mb-3">
                            Intended outcomes
                          </h4>
                          <ul className="space-y-2">
                            {detail.outcomes.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-sm text-mid leading-relaxed"
                              >
                                <span style={{ color: "#E8194A" }}>•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 text-sm font-semibold"
                            style={{ color: "#E8194A" }}
                          >
                            Discuss programme support →
                          </Link>
                        </div>
                      </div>
                    </details>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-mid text-center mt-8">
            Programme activities and delivery arrangements are determined by
            community priorities, implementation capacity and available
            resources.
          </p>
        </div>
      </section>

      {/* IMPLEMENTATION APPROACH */}
      <section className="py-20 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Our Delivery Model
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-charcoal mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              From Community Needs to Meaningful Action
            </h2>

            <p className="text-mid leading-relaxed">
              We believe meaningful development starts with listening,
              responds to local realities and learns from implementation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {implementationApproach.map((step) => (
              <div
                key={step.number}
                className="p-7 rounded-2xl border border-gray-100 bg-white"
              >
                <p
                  className="text-3xl font-semibold mb-5"
                  style={{ color: "#E8194A" }}
                >
                  {step.number}
                </p>

                <h3 className="font-semibold text-charcoal text-lg mb-3">
                  {step.title}
                </h3>

                <p className="text-sm text-mid leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE WE WORK */}
      <section className="py-20 px-4 bg-subtle">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Our Community Focus
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-charcoal mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Rooted in Communities. Focused on Wider Impact.
            </h2>

            <p className="text-mid leading-relaxed">
              MOCHO's community roots and implementation focus include Kayole
              in Nairobi County and Rusinga Island in Homa Bay County. Our
              interventions are designed to respond to the different needs and
              opportunities within these communities.
            </p>
          </div>


<div className="grid md:grid-cols-2 gap-8">
  {/* KAYOLE */}
  <article className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="h-64 overflow-hidden">
      <img
        src="/images/kayole.jpeg"
        alt="Kayole community in Nairobi, Kenya"
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div className="p-8 md:p-10">
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: "#E8194A" }}
      >
        Urban Community Focus
      </p>

      <h3 className="text-2xl font-semibold text-charcoal mb-4">
        Kayole, Nairobi County
      </h3>

      <p className="text-sm text-mid leading-relaxed mb-5">
        Our urban community focus includes supporting adolescent girls
        and young mothers through digital inclusion, practical skills
        development, reproductive health awareness, psychosocial
        support and livelihood pathways.
      </p>

      <p className="text-sm text-mid leading-relaxed">
        Community engagement and partnerships help shape interventions
        around the needs and opportunities identified locally.
      </p>
    </div>
  </article>

  {/* RUSINGA ISLAND */}
  <article className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="h-64 overflow-hidden">
      <img
        src="/images/rusinga.jpeg"
        alt="Rusinga Island in Homa Bay County, Kenya"
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div className="p-8 md:p-10">
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: "#E8194A" }}
      >
        Rural Community Focus
      </p>

      <h3 className="text-2xl font-semibold text-charcoal mb-4">
        Rusinga Island, Homa Bay County
      </h3>

      <p className="text-sm text-mid leading-relaxed mb-5">
        Our community-rooted focus includes maternal and reproductive
        health awareness, menstrual health, adolescent girls'
        empowerment, young mothers' support and women's economic
        participation.
      </p>

      <p className="text-sm text-mid leading-relaxed">
        Activities are intended to respond to local priorities and
        strengthen access to relevant information, support and
        opportunities.
      </p>
    </div>
  </article>
</div>




          <p className="text-xs text-mid text-center mt-7">
            Specific activities, coverage and delivery schedules depend on
            community priorities, local partnerships and available resources.
          </p>
        </div>
      </section>

      {/* ACCOUNTABILITY */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Accountability and Learning
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-charcoal mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Responsible Programmes. Meaningful Progress.
            </h2>

            <p className="text-mid leading-relaxed mb-5">
              MOCHO recognises that meaningful development requires more than
              counting activities. We seek to understand whether interventions
              are relevant, accessible and contributing to their intended
              outcomes.
            </p>

            <p className="text-mid leading-relaxed">
              Our monitoring approach may include participant registration,
              attendance records, activity reports, feedback, assessments
              where appropriate, referrals and follow-up documentation.
            </p>
          </div>

          <div
            className="p-8 md:p-10 rounded-3xl"
            style={{ background: "#FFF7F9" }}
          >
            <h3 className="text-xl font-semibold text-charcoal mb-7">
              Our commitments
            </h3>

            <div className="space-y-6">
              {[
                [
                  "Safeguarding",
                  "Protecting children, young mothers and vulnerable participants from abuse, exploitation and harm.",
                ],
                [
                  "Transparency",
                  "Documenting programme activities and responsible use of resources.",
                ],
                [
                  "Participation",
                  "Listening to community feedback and respecting participant dignity.",
                ],
                [
                  "Evidence",
                  "Using relevant monitoring information to understand progress and improve delivery.",
                ],
                [
                  "Learning",
                  "Adapting interventions in response to community needs and implementation lessons.",
                ],
              ].map(([title, description]) => (
                <div key={title}>
                  <h4 className="font-semibold text-charcoal mb-1">{title}</h4>
                  <p className="text-sm text-mid leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP INITIATIVE */}
      <section className="py-20 md:py-24 px-4 bg-charcoal">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden">
            <img
              src={IMAGES.digitalTraining}
              alt="Digital skills training activities"
              className="w-full h-full min-h-80 object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Featured Initiative
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Digital Futures for Teen Mothers
            </h2>

            <p
              className="text-lg italic mb-6"
              style={{ color: "#E8194A", fontFamily: "var(--font-display)" }}
            >
              Empowered Mothers. Brighter Futures.
            </p>

            <p className="text-white/70 leading-relaxed mb-5">
              Digital Futures for Teen Mothers is an integrated empowerment
              initiative designed to help young mothers build the knowledge,
              practical capabilities and confidence needed to explore
              education, entrepreneurship and digital livelihood
              opportunities.
            </p>

            <p className="text-white/70 leading-relaxed mb-5">
              The initiative brings together personal development,
              psychosocial support, financial literacy, digital skills,
              entrepreneurship, vocational pathways and mentorship.
            </p>

            <p className="text-white/70 leading-relaxed mb-8">
              Its approach connects learning with practical application,
              further opportunities and continued participant engagement.
            </p>

            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-white border border-white/30 hover:bg-white/10 transition-all"
            >
              Support This Initiative →
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNERSHIPS */}
      <section className="py-20 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "#E8194A" }}
            >
              Partner With MOCHO
            </p>

            <h2
              className="text-3xl md:text-4xl font-semibold text-charcoal mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Invest in Programmes That Create Opportunities
            </h2>

            <p className="text-mid leading-relaxed">
              We welcome collaboration with foundations, development partners,
              corporate CSR programmes, government institutions, health
              facilities and individuals committed to improving the wellbeing
              and opportunities of women and girls.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Programme Funding",
                description:
                  "Support programme delivery, training materials, community outreach, participant support, mentorship and monitoring activities.",
              },
              {
                title: "Technical Partnerships",
                description:
                  "Collaborate through professional expertise, training, health services, mentorship, referrals and institutional support.",
              },
              {
                title: "Community Investment",
                description:
                  "Support practical interventions that respond to local needs and strengthen opportunities for vulnerable women, girls and families.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl border border-gray-100 bg-white"
              >
                <h3 className="text-xl font-semibold text-charcoal mb-4">
                  {item.title}
                </h3>

                <p className="text-sm text-mid leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-12 p-8 md:p-12 rounded-3xl text-center"
            style={{ background: "#FFF0F4" }}
          >
            <h3
              className="text-2xl md:text-3xl font-semibold text-charcoal mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Together, We Can Expand the Possibilities
            </h3>

            <p className="text-mid max-w-2xl mx-auto leading-relaxed mb-8">
              Your partnership can help strengthen community programmes,
              expand access to practical opportunities and support young
              mothers and girls to build healthier, more secure futures.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-full font-semibold text-sm text-white"
                style={{ background: "#E8194A" }}
              >
                Discuss a Partnership
              </Link>

              <Link
                to="/donate"
                className="px-8 py-3.5 rounded-full font-semibold text-sm border border-gray-300 text-charcoal hover:bg-white transition-all"
              >
                Donate to MOCHO
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
