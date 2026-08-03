// import React, { useState } from "react";
// import Footer from "./Footer";

// export default function HeaderAnalyzer() {
//     const [headerInput, setHeaderInput] = useState("");
//     const [analysisResult, setAnalysisResult] = useState(null);

//     const handleAnalyze = () => {
//         if (headerInput.trim() === "") {
//             alert("Please paste email headers first.");
//             return;
//         }
//         setAnalysisResult(`Analyzing headers...\n\n${headerInput}`);
//     };

//     return (
//         <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#0f172a", color: "#e0e7ff", padding: "3rem" }}>
//             <header style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", marginBottom: "3rem" }}>
//                 <h1 style={{ fontWeight: "bold", fontSize: "2.5rem" }}>
//                     <span style={{ color: "#2563eb" }}>Email Header</span> <span>Forensics</span>
//                 </h1>
//                 <p style={{ fontSize: "1.1rem", marginTop: "1rem", color: "#94a3b8" }}>
//                     Deep technical analysis of email headers to detect spoofing, authentication failures,<br /> and suspicious routing patterns.
//                 </p>
//             </header>

//             <main style={{ display: "flex", justifyContent: "center", gap: "2rem", maxWidth: "900px", margin: "0 auto", flexWrap: "wrap" }}>
//                 <section style={{ backgroundColor: "#1e293b", borderRadius: "12px", padding: "1.5rem", flex: "1 1 350px", minWidth: "300px" }}>
//                     <h2 style={{ color: "#e0e7ff", marginBottom: "1rem" }}>
//                         <code style={{ color: "#2563eb" }}>{">_"}</code> Email Headers Input
//                     </h2>

//                     <div style={{ backgroundColor: "#0f172a", borderRadius: "8px", padding: "1rem", fontFamily: "'Courier New', Courier, monospace", color: "#16a34a", minHeight: "200px" }}>
//                         <textarea
//                             value={headerInput}
//                             onChange={(e) => setHeaderInput(e.target.value)}
//                             placeholder={`Paste raw email headers here...\nReceived: from mail.example.com\nReturn-Path: <sender@example.com>\nDKIM-Signature: v=1; a=rsa-sha256; ...`}
//                             style={{
//                                 width: "100%",
//                                 height: "200px",
//                                 backgroundColor: "transparent",
//                                 border: "none",
//                                 outline: "none",
//                                 color: "#16a34a",
//                                 fontSize: "0.9rem",
//                                 resize: "none",
//                                 fontFamily: "'Courier New', Courier, monospace",
//                             }}
//                         />
//                     </div>

//                     <button
//                         onClick={handleAnalyze}
//                         style={{
//                             marginTop: "1rem",
//                             width: "100%",
//                             backgroundColor: "#2563eb",
//                             border: "none",
//                             padding: "0.75rem",
//                             color: "white",
//                             fontWeight: "bold",
//                             borderRadius: "8px",
//                             cursor: "pointer",
//                         }}
//                     >
//                         ⚡ Run Forensic Analysis
//                     </button>
//                 </section>

//                 <section
//                     style={{
//                         backgroundColor: "#1e293b",
//                         borderRadius: "12px",
//                         padding: "2rem",
//                         flex: "1 1 350px",
//                         minWidth: "300px",
//                         display: "flex",
//                         flexDirection: "column",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         color: "#64748b",
//                         fontFamily: "'Courier New', Courier, monospace",
//                         fontSize: "1rem",
//                         minHeight: "280px",
//                         textAlign: "center",
//                     }}
//                 >
//                     {!analysisResult ? (
//                         <>
//                             <div style={{ fontSize: "3rem", marginBottom: "1rem", color: "#475569" }}>{">_"}</div>
//                             <strong style={{ color: "#e0e7ff", marginBottom: "0.5rem" }}>Forensics Console Ready</strong>
//                             <p>Paste email headers to start deep technical analysis</p>
//                         </>
//                     ) : (
//                         <pre style={{ whiteSpace: "pre-wrap", color: "#a5b4fc", textAlign: "left" }}>{analysisResult}</pre>
//                     )}
//                 </section>
//             </main>

//             <Footer />
//         </div>
//     );
// }
// ./pages/HeaderAnalyzer.jsx
import React, { useState } from "react";
import Footer from "../components/Footer"; // Optional, since Footer is in App.jsx

export default function HeaderAnalyzer() {
    const [headerInput, setHeaderInput] = useState("");
    const [analysisResult, setAnalysisResult] = useState(null);

    const handleAnalyze = () => {
        if (headerInput.trim() === "") {
            alert("Please paste email headers first.");
            return;
        }
        setAnalysisResult(`Analyzing headers...\n\n${headerInput}`);
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-12 flex flex-col items-center">
            <header className="max-w-3xl text-center mb-12">
                <h1 className="text-4xl font-bold">
                    <span className="text-blue-600">Email Header</span> Forensics
                </h1>
                <p className="text-gray-400 mt-3 text-lg">
                    Deep technical analysis of email headers to detect spoofing, authentication failures,
                    <br />
                    and suspicious routing patterns.
                </p>
            </header>

            <main className="flex max-w-3xl w-full gap-8 flex-wrap justify-center">
                {/* Left Panel */}
                <section className="bg-[#1e293b] rounded-xl p-6 flex-1 min-w-[320px]">
                    <h2 className="text-white mb-4">
                        <code className="text-blue-600">{">_"}</code> Email Headers Input
                    </h2>
                    <textarea
                        className="bg-[#0f172a] text-green-500 font-mono rounded-md w-full h-48 p-4 resize-none outline-none border-none"
                        placeholder={`Paste raw email headers here...
Received: from mail.example.com
Return-Path: <sender@example.com>
DKIM-Signature: v=1; a=rsa-sha256; ...`}
                        value={headerInput}
                        onChange={(e) => setHeaderInput(e.target.value)}
                    />
                    <button
                        onClick={handleAnalyze}
                        className="mt-4 w-full bg-blue-700 text-white py-3 rounded-md font-semibold hover:bg-blue-800 transition"
                    >
                        ⚡ Run Forensic Analysis
                    </button>
                </section>

                {/* Right Panel */}
                <section className="bg-[#1e293b] rounded-xl p-10 flex-1 min-w-[320px] flex flex-col justify-center items-center text-center text-gray-500 font-mono min-h-[280px]">
                    {!analysisResult ? (
                        <>
                            <div className="text-6xl mb-6 text-gray-600">{">_"}</div>
                            <strong className="text-white mb-2">Forensics Console Ready</strong>
                            <p>Paste email headers to start deep technical analysis</p>
                        </>
                    ) : (
                        <pre className="text-blue-300 whitespace-pre-wrap text-left w-full">{analysisResult}</pre>
                    )}
                </section>
            </main>
        </div>
    );
}
