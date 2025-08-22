import { useState, useRef, useEffect, useContext } from "react";
import RouteContext from "../Context/RouteContext/RouteContext";


let onboardingData = [
    {
        title: "unleach your Financial Freedom with Finance",
        text: " Your money is your craft. With Finance flexible accounts, enjoy the greatest degree of financial freedom you can get.",
    },
    {
        title: "Enjoy absolute privacy and protection for your account",
        text: "With our military-grade technology, you can rest assured that all your financial transactions are done with the highest levels of security and privacy.",
    },
    {
        title: "A system you can rely on.",
        text: "We know the importance of your time and transactions, so we have provided the best devices and infrastructure to ensure the continuity of the best service.",
    },
    {
        title: "Welcome To Finance",
        text: "An amazing experience awaits you, are you ready?",
    },
];

const Onboarding = () => {
    
        const { completeOnboarding } = useContext(RouteContext);

    const [currentSlide, setCurrentSlide] = useState(0);
    const [showOnboarding, setShowOnboarding] = useState(false);
    const startX = useRef(0);
    // const navigate = useNavigate();

    useEffect(() => {
        const seen = localStorage.getItem("hasSeenOnboarding");
        setShowOnboarding(!seen);
    }, []);

    // Slide navigation helpers
    const updateSlide = (i) => {
        if (i < 0) i = 0;
        if (i >= onboardingData.length) i = onboardingData.length - 1;
        setCurrentSlide(i);
    };

    // const finishOnboarding = () => {
    //     // localStorage.setItem("hasSeenOnboarding", "true");
    //     // setShowOnboarding(false);
    //     // navigate('/login');
    // };

    // Mouse/touch handlers
    const handleTouchStart = (e) => {
        startX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        const endX = e.changedTouches[0].clientX;
        handleSwipe(startX.current - endX);
    };

    const handleMouseDown = (e) => {
        startX.current = e.clientX;
    };

    const handleMouseUp = (e) => {
        const endX = e.clientX;
        handleSwipe(startX.current - endX);
    };

    const handleSwipe = (diff) => {
        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentSlide < onboardingData.length - 1) {
                updateSlide(currentSlide + 1);
            } else if (diff < 0 && currentSlide > 0) {
                updateSlide(currentSlide - 1);
            }
        }
    };

    // Only render onboarding if showOnboarding is true
    if (!showOnboarding) {
        return null;
    }

    // Render onboarding slides
    return (
        <>
            <div className="flex flex-col absolute bottom-0 m-8 select-none">
                <div
                    className="w-full relative overflow-hidden"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                >
                    {onboardingData.map((bord, i) => {
                        // Highlight 'Finance' in the title
                        const title = bord.title.replace(
                            /(Finance)/g,
                            '<span class="t-main">$1</span>'
                        );
                        return (
                            <div
                                key={i}
                                className={
                                    currentSlide === i
                                        ? "onboarding-slide active"
                                        : "onboarding-slide"
                                }
                                style={{
                                    display:
                                        currentSlide === i ? "flex" : "none",
                                    flexDirection: "column",
                                    padding: 15,
                                    boxSizing: "border-box",
                                }}
                            >
                                <h1
                                    className="text-6xl leading-tight mb-2.5 font-black"
                                    dangerouslySetInnerHTML={{ __html: title }}
                                />
                                <p className="t-gray-3 mb-5">{bord.text}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Indicators */}
                <div
                    style={{
                        display: "flex",
                        gap: 8,
                        marginTop: 10,
                        justifyContent: "center",
                    }}
                >
                    {onboardingData.map((_, i) => (
                        <div
                            key={i}
                            className={`mb-5 ${
                                currentSlide === i
                                    ? "onboarding-indicator active"
                                    : "onboarding-indicator"
                            }`}
                        />
                    ))}
                </div>

                <div>
                    <div></div>
                    {/* Buttons */}
                    <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                        {currentSlide === onboardingData.length - 1 ? (
                            <>
                                {/* <button
                                    className="bg-main p-5 rounded-2xl text-white text-xl cursor-pointer font-black"
                                    style={{ flex: 1 }}
                                    onClick={finishOnboarding}
                                >
                                    Register
                                </button> */}
                                <button
                                    className="bg-gray-300 p-5 rounded-2xl text-black text-xl cursor-pointer font-black"
                                    style={{ flex: 1 }}
                                    onClick={completeOnboarding}
                                >
                                    let's Start
                                </button>
                            </>
                        ) : (
                            <button
                                className="w-full bg-main p-5 rounded-2xl text-white text-xl cursor-pointer font-black"
                                onClick={() => updateSlide(currentSlide + 1)}
                            >
                                Continue
                            </button>
                        )}
                    </div>
                </div>
                {/* Animations CSS */}
                <style>{`
                .finance-highlight {
                    color: #2969ff;
                    font-weight: bold;
                    background: linear-gradient(90deg,#2969ff 0%,#4CAF50 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-fill-color: transparent;
                }
                .onboarding-slide {
                    opacity: 0;
                    transform: scale(0.9) translateY(30px);
                    transition: opacity 0.6s cubic-bezier(.77,0,.18,1), transform 0.6s cubic-bezier(.77,0,.18,1);
                }
                .onboarding-slide.active {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                    animation: popIn 0.7s cubic-bezier(.77,0,.18,1);
                }
                @keyframes popIn {
                    0% { opacity: 0; transform: scale(0.8) translateY(40px); }
                    60% { opacity: 1; transform: scale(1.05) translateY(-5px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                }
                .onboarding-indicator {
                    width: 5px;
                    height: 5px;
                    border-radius: 50%;
                    background: #ccc;
                    transition: all 0.4s cubic-bezier(.77,0,.18,1);
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                }
                .onboarding-indicator.active {
                    width: 30px;
                    border-radius: 3px;
                    // background: #4CAF50;
                             background: #2969ff;
                    animation: indicatorPop 0.5s cubic-bezier(.77,0,.18,1);
                }
                @keyframes indicatorPop {
                    0% { width: 10px; background: #ccc; }
                    60% { width: 22px; background: #2969ff; }
                    100% { width: 18px; background: #2969ff; }
                }
            `}</style>
            </div>
        </>
    );
};

export default Onboarding;
                    // background: #4CAF50;