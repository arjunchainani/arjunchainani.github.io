import { useState, useEffect } from "react";

const News = [
    // {
    //     headline: "Test",
    //     date: "July 10, 2006",
    //     description: "The goat comes to life!",
    //     image_path: "/assets/logos/github.png",
    //     link: 'https://www.google.com/',
    // },
    {
        headline: "Completed internship at SpaceX!",
        date: "Dec 18, 2026",
        description: "I spent my Fall 2026 interning at SpaceX on the Starship Launch Hardware team, working on controls for heat shield tile manufacturing at the Cape! It was an honor to contribute to the Starship program, and experience some critical launches and milestones!",
        image_path: "/assets/spacex.jpeg",
    },
    {
        headline: "Completed internship at Rivian!",
        date: "Aug 14, 2026",
        description: "I interned at Rivian during Summer 2026 on the Autonomy Middleware team in the Bay Area! I had a great time working on ML inference software for orchestrating multi-model perception pipelines on vehicle GPUs and accelerating the development of Rivian's self-driving platform!",
        image_path: "/assets/rivian.jpg",
    },
    {
        headline: "Competed at 2026 NASA Lunabotics Robotic Mining Challenge",
        date: "May 22, 2026",
        description: "As President of UIUC's Illinois Robotics in Space RSO, I led the 40-member team to design and build an autonomous lunar rover for in-situ resource utilization (ISRU) in an artificial lunar environment. In our first nationals appearance in 7 years, our team placed 19th in berm construction, 7th in Systems Engineering, and won NASA's inaugural Rocket Award at Kennedy Space Center, Florida!",
        image_path: "/assets/lunabotics_2026.jpg",
        link: "https://www.nasa.gov/centers-and-facilities/kennedy/nasas-2026-lunabotics-winning-student-teams-engineering-lunar-future/"
    },
    {
        headline: "Awarded 2025 Jerry Fiddler Innovation Undergraduate Student Fellowship",
        date: "Oct 31, 2025",
        description: "I won the $1,500 Jerry Fiddler Innovation Undergraduate Fellowship for outstanding interdisciplinary research contributions! My award selection was focused around my work on LSST anomaly detection.",
        image_path: "/assets/fiddler_award_reception.jpg",
        link: 'https://astro.illinois.edu/news/2025-11-25/illinois-astronomy-students-awarded-fiddler-fellowships-cutting-edge-research'
    },
    {
        headline: "Named Outstanding NCSA SPIN Intern 2024-25 (Outstanding Student Leadership)",
        date: "May 29, 2025",
        description: "I was interviewed for and featured by the NCSA's end-of-year article on the Students Pushing Innovation (SPIN) program. This article spotlights my involvement as co-organizer of the 3rd Annual NCSA Students Research Conference in April 2025, as well as my research throughout the school year on transient anomaly detection for the LSST!",
        image_path: "/assets/Arjun-Shaan-Bill-Gropp.jpeg",
        link: 'https://www.ncsa.illinois.edu/spin-closes-out-a-year-of-accomplishments-and-recognizes-the-outstanding-work-of-the-programs-interns-and-mentors/',
    },
];

const getVisibleCount = (width: number) => {
  if (width < 768) return 1; // mobile
  if (width < 1024) return 2; // tablet
  return 3; // desktop
};

const getBoxWidth = (width: number) => {
  if (width < 768) return 300 + 20; // mobile: smaller boxes + gap
  if (width < 1024) return 350 + 25; // tablet: medium boxes + gap
  return 375 + 30; // desktop: full size + gap
};


const NewsList = () => {
    const [startIndex, setStartIndex] = useState(0);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
    
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    const visibleCount = getVisibleCount(windowWidth);
    const boxWidth = getBoxWidth(windowWidth);
    const endIndex = startIndex + visibleCount;
    const canScrollLeft = startIndex > 0;
    const canScrollRight = endIndex < News.length;

    const handleLeft = () => {
        if (canScrollLeft) setStartIndex(startIndex - 1);
    };
    const handleRight = () => {
        if (canScrollRight) setStartIndex(startIndex + 1);
    };

    return (
        <div className="news_carousel_container">
            <button
                className="news_arrow left"
                onClick={handleLeft}
                disabled={!canScrollLeft}
            >
                &#8592;
            </button>
            <div className="news_panel_wrapper">
                <div
                    className="news_panel"
                    style={{
                        transform: `translateX(-${startIndex * boxWidth}px)`,
                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                        width: `${News.length * boxWidth}px`,
                    }}
                >
                    {News.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="news_box"
                            >
                                <h2 className="news_headline">{item.headline}</h2>
                                <img src={item.image_path} alt="image" className="news_images" />
                                <h6 className="news_date">{item.date}</h6>
                                <p className="news_description">{item.description}</p>
                            {item.link && (
                                <p className="news_description">
                                    <a href={item.link} className="news_link" target="_blank" rel="noopener noreferrer">
                                        Read more <i className="fas fa-external-link-alt"></i>
                                    </a>
                                </p>
                            )}
                            </div>
                        );
                    })}
                </div>
            </div>
            <button
                className="news_arrow right"
                onClick={handleRight}
                disabled={!canScrollRight}
            >
                &#8594;
            </button>
        </div>
    );
};

export default NewsList;