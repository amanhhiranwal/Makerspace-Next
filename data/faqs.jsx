// FAQ content per page. Answers are JSX so they can hold lists and emphasis.

export const homeFaqs = [
  {
    id: "tab1",
    label: "Getting Started & Setup",
    items: [
      {
        question: "How long does makerspace setup take?",
        answer:
          "Our complete installation process typically requires 4-6 weeks from contract signing to full operation. This includes space planning and design (1-2 weeks), equipment installation and testing (2-3 weeks), plus comprehensive teacher training (1 week intensive program). We also provide ongoing support to ensure smooth operation from day one.",
      },
      {
        question: "What age groups do you serve?",
        answer: (
          <>
            We design programs for learners aged 6-18+ with age-appropriate curricula:
            <ul>
              <li>Elementary students focus on creativity and basic collaboration skills</li>
              <li>Middle schoolers engage in design thinking and STEM integration</li>
              <li>High school students tackle advanced projects and entrepreneurship</li>
              <li>College and adult programs available through specialized partnerships</li>
            </ul>
          </>
        ),
      },
      {
        question: "Do you provide teacher training support?",
        answer:
          "Absolutely! Our support includes a 40-hour initial certification program covering all equipment and curriculum integration. Teachers receive monthly workshops, online resources, peer networking opportunities, and annual conferences. Plus, our 24/7 help desk provides technical and educational guidance whenever needed",
      },
      {
        question: "What space requirements are needed?",
        answer:
          "We recommend a minimum of 800 square feet for basic functionality, though 1,200-1,500 square feet allows for optimal program offerings. Our flexible design approach adapts to existing classroom layouts and constraints while ensuring all installations meet educational facility safety standards.",
      },
      {
        question: "Are there ongoing maintenance costs involved?",
        answer: (
          <>
            Annual maintenance packages range from $2,500-$5,000 based on equipment level and usage. This
            covers:
            <ul>
              <li>Equipment servicing and repairs</li>
              <li>Software updates and new features</li>
              <li>Replacement parts and consumables</li>
              <li>Optional extended warranties and priority support</li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    id: "tab2",
    label: "Setting up in Schools",
    items: [
      {
        question: "How do makerspaces improve student outcomes?",
        answer:
          "Our programs deliver measurable results with 25% average improvement in STEM subject scores and 85% of students reporting increased motivation for learning. Students develop enhanced problem-solving, collaboration, and creative thinking abilities while gaining skills directly applicable to 21st-century careers.",
      },
      {
        question: "What real-world projects do students create?",
        answer:
          "Projects span from community problem-solving initiatives addressing local challenges to technology development like apps and IoT devices. Students also launch entrepreneurial ventures with mentorship support and participate in global collaborations connecting classrooms worldwide for cross-cultural learning experiences.",
      },
      {
        question: "How does this integrate with curriculum?",
        answer: (
          <>
            Our programs align seamlessly with educational standards including Common Core and NGSS. We
            integrate:
            <ul>
              <li>Mathematics, science, art, and social studies into making projects</li>
              <li>Portfolio-based evaluation complementing traditional testing</li>
              <li>Ready-made lesson plans and rubrics for easy classroom adoption</li>
              <li>Assessment tools that demonstrate learning outcomes clearly</li>
            </ul>
          </>
        ),
      },
      {
        question: "What skills do students actually develop?",
        answer:
          "Students gain both technical skills (3D design, coding, electronics, prototyping) and essential soft skills (communication, teamwork, leadership). We focus on developing growth mindset, resilience, and creative confidence while building industry-relevant capabilities valued by employers and universities.",
      },
      {
        question: "Do you track learning progress effectively?",
        answer: (
          <>
            Yes, through comprehensive digital portfolios where students document projects and reflections
            over time. Our system includes:
            <ul>
              <li>Clear competency mapping showing skill progression</li>
              <li>Regular analytics reports on engagement and outcomes</li>
              <li>Transparent parent communication and achievement celebration</li>
              <li>Data-driven insights for continuous program improvement</li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    id: "tab3",
    label: "Technology & Resources",
    items: [
      {
        question: "What equipment is included initially?",
        answer:
          "Your makerspace includes digital fabrication tools (3D printers, laser cutters), electronics and robotics kits (Arduino, sensors, programmable platforms), traditional making supplies, and computing resources with design software licenses and cloud storage access.",
      },
      {
        question: "How do you handle technology updates?",
        answer:
          "We maintain cutting-edge capabilities through annual equipment refreshes and automatic software updates. Our strategic technology roadmap ensures long-term relevance, with community feedback driving equipment selection and upgrade priorities to meet evolving educational needs",
      },
      {
        question: "Is technical support available continuously?",
        answer: (
          <>
            Our comprehensive support includes:
            <ul>
              <li>24/7 help desk for urgent issues via phone, email, and chat</li>
              <li>Remote assistance with screen sharing for quick resolution</li>
              <li>Scheduled maintenance and emergency on-site repair services</li>
              <li>Ongoing user training to build independence and reduce support needs</li>
            </ul>
          </>
        ),
      },
      {
        question: "What safety measures are implemented?",
        answer:
          "Safety is paramount with age-appropriate equipment access based on student maturity and training levels. We provide comprehensive safety protocols, protective equipment, and clear supervision standards with proper adult-to-student ratios for all activities.",
      },
      {
        question: "Can we customize our equipment selection?",
        answer:
          "Absolutely! We conduct thorough needs assessments to understand your curriculum goals and student interests. Our scalable packages match available budgets while addressing regional industry needs, with clear expansion pathways for adding capabilities over time.",
      },
    ],
  },
  {
    id: "tab4",
    label: "Partnership & Franchise",
    items: [
      {
        question: "What does Masters+ franchise include?",
        answer:
          "Our comprehensive franchise package covers complete setup (space design, equipment installation), extensive training and certification programs, marketing support with branding materials, and ongoing partnership benefits including access to our global network and continuous improvement resources.",
      },
      {
        question: "What are the franchise investment requirements? (Rough Numbers)",
        answer: (
          <>
            Initial investment ranges from $75,000-$150,000 depending on size and location, including:
            <ul>
              <li>Equipment package: $40,000-$80,000</li>
              <li>Training and support: $15,000-$25,000</li>
              <li>Recommended working capital: $20,000-$45,000 for first-year operations</li>
              <li>All costs transparently outlined with no hidden fees</li>
            </ul>
          </>
        ),
      },
      {
        question: "Do you provide ongoing business support?",
        answer:
          "Yes, our ongoing support includes operational guidance for scheduling and program delivery, marketing assets and campaign strategies, financial planning tools with revenue projections, plus regular franchisee meetings for peer networking and collaborative problem-solving.",
      },
      {
        question: "How quickly can franchises become profitable?",
        answer:
          "Most locations achieve break-even within 18-24 months with typical revenue patterns showing 30% growth in year two and 50% in year three. Success depends on location, community engagement, and program quality - our proven model and support maximize success probability.",
      },
      {
        question: "What territories are currently available?",
        answer:
          "We're expanding globally with opportunities in major North American metropolitan areas, European markets, Asia-Pacific regions, and Latin America. We provide demographic and competitive analysis for territory selection, with franchisees receiving exclusive rights and protected geographic boundaries.",
      },
    ],
  },
  {
    id: "tab5",
    label: "Community & Support",
    items: [
      {
        question: "How does the global community work?",
        answer:
          "Our digital platform serves as a hub for resource sharing and peer connection, facilitating global projects that connect students across cultures. Members access best practice sharing through webinars and case studies, plus attend our annual global conference for networking and learning.",
      },
      {
        question: "What ongoing support do schools receive?",
        answer:
          "Schools benefit from monthly check-ins with dedicated success managers, quarterly curriculum updates with new projects and lessons, professional development workshops, and regional peer networks for educator collaboration and shared problem-solving.",
      },
      {
        question: "Can students collaborate with international peers?",
        answer:
          "Yes! Our global project platform creates structured initiatives connecting classrooms worldwide. Projects are designed to build cultural exchange and global awareness, with optional foreign language integration and international student showcase opportunities through exhibitions and competitions.",
      },
      {
        question: "How do you measure program success?",
        answer: (
          <>
            We track multiple success indicators including:
            <ul>
              <li>Student engagement levels and skill development metrics</li>
              <li>Teacher satisfaction through regular surveys</li>
              <li>Parent feedback on community perception and student enthusiasm</li>
              <li>Long-term alumni tracking for college success and career outcomes</li>
            </ul>
          </>
        ),
      },
      {
        question: "What resources are available for educators?",
        answer:
          "Educators access our comprehensive digital library with thousands of project templates and lesson plans, video tutorials for equipment training, active peer forums for sharing innovations, and expert mentorship from experienced educators and industry professionals for ongoing guidance and support.",
      },
    ],
  },
];

export const franchiseFaqs = [
  {
    id: "tab1",
    label: "Investment & Financial",
    items: [
      {
        question: "What's the total investment required?",
        answer:
          "Investment covers lab design and buildout, equipment, Masters Connect platform licensing, trainer certification, initial marketing, and 12 months of support. Specific costs vary by location and space size.",
      },
      {
        question: "What's the break-even timeline?",
        answer:
          "Most franchises achieve break-even within 6-12 months based on footfall, membership adoption, and program uptake. Your operations dashboard tracks real-time revenue metrics.",
      },
      {
        question: "Are there ongoing royalties or fees?",
        answer:
          "Yes, a percentage-based monthly service fee covers platform maintenance, trainer support, curriculum updates, content creation, and technical assistance for seamless operations.",
      },
      {
        question: "Can I operate multiple locations?",
        answer:
          "Absolutely. Successful franchisees scale to 2-3 locations within 18-24 months. We provide multi-location operational support and consolidated analytics.",
      },
      {
        question: "What happens if revenue projections aren't met?",
        answer:
          "We conduct monthly business reviews, identify growth opportunities, optimize pricing and programming, and adjust marketing strategies to drive footfall and retention.",
      },
    ],
  },
  {
    id: "tab2",
    label: "Operations & Support",
    items: [
      {
        question: "Who manages day-to-day operations?",
        answer:
          "You manage the space, community relationships, and bookings. We provide trained facilitators, curriculum delivery, technical support, and operational systems via Masters Connect.",
      },
      {
        question: "How much staff do I need to hire?",
        answer:
          "Depends on your space size and session volume. We provide trainer recruitment guidance, certification programs, and ongoing upskilling to build your team efficiently.",
      },
      {
        question: "What training do I receive before launch?",
        answer:
          "Comprehensive onboarding includes site setup, system training, curriculum overview, marketing strategy, pricing optimization, and a dedicated launch week with our team on-site.",
      },
      {
        question: "How often are new modules and content added?",
        answer:
          "We release updated modules quarterly with latest industry tools like Fusion 360, Arduino IDE, Unreal Engine. All updates are automatically available to your students.",
      },
      {
        question: "What if equipment breaks down?",
        answer:
          "Technical support team handles troubleshooting remotely. We coordinate repairs, provide backup equipment during downtime, and cover maintenance costs under the service agreement.",
      },
    ],
  },
  {
    id: "tab3",
    label: "Revenue & Growth",
    items: [
      {
        question: "How do I generate revenue from different age groups?",
        answer:
          "Drop-in sessions serve casual learners, memberships lock in recurring revenue, bootcamps offer premium pricing, school programs add bulk revenue, and corporate workshops create seasonal spikes.",
      },
      {
        question: "Can I sell equipment and kits to students?",
        answer:
          "Yes. Branded kits, take-home projects, and advanced equipment purchases create additional margin. We provide inventory management and supplier relationships to optimize margins.",
      },
      {
        question: "How do I attract walk-in customers?",
        answer:
          "Masters Connect platform includes marketing templates, social media content, local SEO optimization, and referral program management. We support community events and grand openings.",
      },
      {
        question: "What's typical monthly revenue potential?",
        answer:
          "Varies by location, footfall, and program mix. Strong franchises generate between recurring memberships, per-visit sessions, bootcamps, and corporate programs combined revenue streams.",
      },
      {
        question: "How do I scale revenue without hiring more staff?",
        answer:
          "Automation through Masters Connect reduces administrative overhead. Tiered pricing, group programs, and online extended content keep revenue growing without proportional staff increases.",
      },
    ],
  },
  {
    id: "tab4",
    label: "Technology & Platform",
    items: [
      {
        question: "How does Masters Connect help manage my business?",
        answer:
          "Complete dashboard tracks student profiles, revenue per session, footfall analytics, staff scheduling, booking management, automated invoicing, and student progression data in real-time.",
      },
      {
        question: "What is PAL and how does it work?",
        answer:
          "PAL (Personalized AI Learning) assesses student skill levels, recommends personalized learning paths across 21+ modules, and tracks progress with adaptive difficulty adjustments.",
      },
      {
        question: "Do parents see their child's progress?",
        answer:
          "Yes. Parents access portfolios, skill badges, project showcases, and progress reports through Masters Connect—giving them visibility into real skill-building outcomes.",
      },
      {
        question: "Is the platform user-friendly for non-tech franchisees?",
        answer:
          "Completely. Intuitive design requires minimal training. Dashboard is visual with key metrics highlighted. Support team is available 24/7 for troubleshooting or questions.",
      },
      {
        question: "Can I integrate my existing booking or payment system?",
        answer:
          "Masters Connect integrates with popular tools and can work alongside your existing systems. Our technical team assists with smooth integration and data migration.",
      },
    ],
  },
  {
    id: "tab5",
    label: "Student Experience & Community",
    items: [
      {
        question: "What age groups can use the makerspace?",
        answer:
          "All ages. Modules and experiences are tailored for K-12 (5-18), with separate offerings for adults and lifelong learners. Same space serves everyone with different experiences.",
      },
      {
        question: "What skills do students actually develop?",
        answer:
          "Design thinking, collaboration, problem-solving, hands-on technical skills (robotics, fabrication, coding), creativity, iterative prototyping, and confidence through tangible project outcomes.",
      },
      {
        question: "How is safety managed with power tools and equipment?",
        answer:
          "All equipment is designed for student use with comprehensive safety protocols. Trainers provide certification, supervision ratios are maintained, and safety audits happen regularly.",
      },
      {
        question: "Can I customize programs for my local market?",
        answer:
          "Yes. While core curriculum is standardized, you can add local workshops, partner with schools on custom modules, and tailor programs to community interests.",
      },
      {
        question: "How do you build community and loyalty?",
        answer:
          "Gamified portfolios, peer projects, showcase events, graduation ceremonies for bootcamps, member recognition, and exclusive community events foster belonging and long-term retention.",
      },
    ],
  },
];
