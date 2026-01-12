import React, { useState } from "react";

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ borderBottom: "1px solid rgba(69, 106, 75, 0.2)", padding: "20px 0" }}>
            <div 
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    padding: "10px 0"
                }}
            >
                <h3 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "20px",
                    color: "#456a4b",
                    margin: 0,
                    fontWeight: "400"
                }}>
                    {question}
                </h3>
                <span style={{ fontSize: "24px", color: "#456a4b" }}>
                    {isOpen ? "−" : "+"}
                </span>
            </div>
            
            {isOpen && (
                <div style={{
                    padding: "10px 0 20px 0",
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#456a4b",
                    opacity: 0.8,
                    maxWidth: "80%"
                }}>
                    {answer}
                </div>
            )}
        </div>
    );
};

const Page9 = () => {
    const faqs = [
        {
            question: "Will the views be protected in the future?",
            answer: "Yes. Atlas is committed to preserving the natural beauty of the highlands. Development guidelines and conservation easements are in place to ensure that the spectacular vistas remain unobstructed for generations to come."
        },
        {
            question: "Can I rent my property?",
            answer: "Property owners have the opportunity to participate in the managed rental program. Our team handles the logistics, ensuring your home is cared for while providing flexibility for your investment."
        },
        {
            question: "What are the approximate closing costs and property taxes?",
            answer: "Closing costs typically range between 1-3% of the purchase price. Property taxes in Patrick County are competitively low compared to national averages; we recommend consulting with our sales team for a detailed breakdown based on specific lot values."
        },
        {
            question: "Who owns, controls, and maintains the roads and infrastructure?",
            answer: "The infrastructure, including roads and common areas, is maintained and controlled by the Property Owners Association (POA). This ensures high-standard maintenance and consistent quality throughout the estate."
        }
    ];

    return (
        <div style={{ 
            backgroundColor: "#fffbe7", 
            minHeight: "100vh", 
            padding: "100px 15%" // Matches your footer margins
        }}>
            {/* Header */}
            <div style={{ marginBottom: "60px" }}>
                <h1 style={{
                    fontFamily: "FannGrotesquePro, serif",
                    fontSize: "30px",
                    color: "#456a4b",
                    marginBottom: "20px"
                }}>
                    Frequently Asked Questions
                </h1>
                <div style={{ width: "60px", height: "2px", backgroundColor: "#976733" }}></div>
            </div>

            {/* FAQ List */}
            <div style={{ marginTop: "40px" }}>
                {faqs.map((faq, index) => (
                    <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>

            
        </div>
    );
};

export default Page9;