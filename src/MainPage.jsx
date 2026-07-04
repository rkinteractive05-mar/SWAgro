import axios from "axios";
import React, { useState } from "react";
import {
  Leaf,
  Upload,
  Brain,
  ShieldCheck,
  Activity,
  CheckCircle,
  ChevronDown,
} from "lucide-react";

import app from './firebase';

const stats = [
  { value: "10,000+", label: "Images Analyzed" },
  { value: "95%", label: "Detection Accuracy" },
  { value: "50+", label: "Supported Plants" },
  { value: "24/7", label: "Availability" },
];

const features = [
  {
    icon: Leaf,
    title: "Prepare Seedlings",
    text: "Start sawi seeds in trays or small containers with moist soil.",
  },
  {
    icon: Activity,
    title: "Transfer & Water",
    text: "Move healthy seedlings into pots and water consistently.",
  },
  {
    icon: Brain,
    title: "Monitor Plant Health",
    text: "Use AI detection to identify diseases and leaf problems early.",
  },
];

const faqs = [
  {
    question: "How often should I water it?",
    answer: "Water 1 to 2 times a day (early morning and late afternoon).",
  },
  {
    question: "How long does Sawi take to grow from seed to harvest?",
    answer: "Sawi is remarkably fast. You can harvest microgreens or very young leaves in just 7 to 14 days. For full-sized bunches with the signature flowering stalks, it takes roughly 30 to 45 days from sowing.",
  },
  {
    question: "Does Sawi need full sun?",
    answer: "Yes, it prefers full sun (at least 6 hours of direct sunlight daily). However, if you live in an exceptionally hot or tropical climate, giving it some afternoon shade or using a light netting cover will prevent the leaves from wilting or getting scorched.",
  },
  {
    question: "What are these tiny holes in the leaves, and how do I fix them?",
    answer: "Tiny, shot-like holes are usually the work of flea beetles, while larger ragged holes are caused by cabbage loopers or diamondback moth caterpillars.",
  },
];

export default function MainPage () {
  const [preview, setPreview] = useState (null);
  const [loading, setLoading] = useState (false);
  const [resultReady, setResultReady] = useState (false);
  const [disease, setDisease] = useState("");
  const [confidence, setConfidence] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [openFaq, setOpenFaq] = useState (null);

  console.log ("Firebase initialized successfully : ", app);

  const handleUpload = async (event) => {
    const file = event.target.files [0];

    if (!file) return;

    const reader = new FileReader ();

    reader.onload = (e) => {
      setPreview (e.target.result);
    };

    reader.readAsDataURL (file);

    setLoading (true);
    setResultReady (false);

    try {
      const formData = new FormData ();
      formData.append ("image", file);

      const response = await axios.post (
<<<<<<< HEAD
        "https://swagro-7305.onrender.com/detect",
        formData
      );


      console.log (response.data);

      const prediction = response.data;

      setDisease (prediction.class);
      setConfidence ((prediction.confidence * 100).toFixed (2) + "%");
      setRecommendation (prediction.reason);

      setResultReady (true);

    } 
    
    catch (error) {
      
      console.error (error);
      alert ("Unable to analyze image.");
    
    }     

    finally {
      setLoading(false);
    }
  };
=======
        "https://<region>-swagro-7305.cloudfunctions.net/detectPlant",
        formData
      );

    console.log (response.data);

    const prediction = response.data [0];

    setDisease (prediction.label);
    setConfidence ((prediction.score * 100).toFixed (2) + "%");
    setRecommendation ("Further inspection is recommended.");

    setResultReady (true);
  } 
  
  catch (error) {
    console.error (error);
    alert ("Unable to analyze image.");
  }

  setLoading (false);
};
>>>>>>> 878ff4a025f5e1ef9c5626697d6eedf9f4ff92df

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Leaf className="text-green-600" />
            <h1 className="font-black text-xl">SWAgro</h1>
          </div>
          <nav className="hidden md:flex gap-6 font-semibold">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#grow">Grow Tool</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative bg-gradient-to-br from-green-900 to-green-700 overflow-hidden">
        
        <img 
          src="https://images.unsplash.com/photo-1579584705540-46ebde56da8d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpbmVzZSUyMEZsb3dlcmluZyUyMENhYmJhZ2V8ZW58MHx8MHx8fDA%3D"
          alt="Fresh Sawi" 
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay pointer-events-none"
        />
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-green-700 px-4 py-2 rounded-full text-white mb-6">
              <Leaf size={16} />
              A beginner-friendly guide for urban balcony growers
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
              Grow Fresh Sawi,<br />Right On Your Balcony.
            </h1>
            <p className="text-green-100 mt-6 text-lg leading-8">
              No farm, no problem. Four simple steps and a smart leaf checker
              take you from seed tray to dinner plate — even in a city apartment.
            </p>
            <a href="#grow" className="inline-block mt-8 bg-white text-green-700 px-8 py-4 rounded-full font-bold">
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* About Sawi */}
      <section id="about" className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-widest text-green-600 font-bold">About Sawi</p>
            <h2 className="text-4xl md:text-5xl font-black mt-4">The Everyday Green That Forgives Mistakes</h2>
            <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
              Sawi is one of the easiest leafy vegetables to grow in Malaysia.
              It grows quickly, tolerates beginner mistakes, and thrives
              in containers, making it ideal for apartment balconies and small urban gardens.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="bg-green-50 rounded-3xl p-10">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-green-700">Scientific Name</h3>
                  <p><i>Brassica rapa var. parachinensis</i></p>
                </div>
                <div>
                  <h3 className="font-bold text-green-700">Family</h3>
                  <p>Brassicaceae</p>
                </div>
                <div>
                  <h3 className="font-bold text-green-700">Harvest Time</h3>
                  <p>30–40 Days</p>
                </div>
                <div>
                  <h3 className="font-bold text-green-700">Climate</h3>
                  <p>Tropical, Prefers Light Shade</p>
                </div>
                <div>
                  <h3 className="font-bold text-green-700">Soil pH</h3>
                  <p>6.0 – 7.5</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-10">
              <div className="flex justify-center mb-6">
                <Leaf size={120} className="text-green-700" />
              </div>
              <h3 className="text-2xl font-bold text-center">Fun Fact</h3>
              <p className="mt-4 text-center text-slate-700">
                Sawi is rich in Vitamins A, C and K — a surprisingly nutritious vegetable considering it can be harvested in just about one month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="grow" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-green-600 uppercase font-bold tracking-widest">FEATURES</p>
          <h2 className="text-4xl font-black mt-4">Grow Sawi In Four Easy Steps</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="bg-white rounded-3xl p-8 shadow-sm border">
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                  <Icon className="text-green-600" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-slate-600">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detection System */}
      <section id="detect" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-black">Smart Sawi Leaf Checker</h2>
            <p className="text-slate-600 mt-4">
              Upload a photo of your sawi leaf and receive AI-powered health analysis.
            </p>
          </div>

          <div className="mt-10 bg-slate-50 rounded-3xl p-8 border">
            <label className="border-2 border-dashed border-green-300 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer">
              <Upload size={50} className="text-green-600" />
              <h3 className="font-bold mt-4">Upload Leaf Image</h3>
              <p className="text-slate-500">JPG, PNG supported</p>
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>

            {preview && (
              <img src={preview} alt="Preview" className="w-full mt-8 rounded-3xl max-h-[500px] object-cover" />
            )}

            {!preview && (
              <div className="mt-8 p-8 text-center border rounded-2xl">No image uploaded yet.</div>
            )}

            {loading && (
              <div className="mt-8 p-8 bg-yellow-50 border border-yellow-200 rounded-2xl text-center">
                Analyzing image...
              </div>
            )}

            {resultReady && (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-8">
                <div className="flex items-center gap-2 text-green-700 font-bold">
                  <CheckCircle />
                  Analysis Complete
                </div>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold">Predicted Disease</h4>
                    <p className="text-xl">{disease}</p>
                  </div>
                  <div>
                    <h4 className="font-bold">Confidence</h4>
                    <p className="text-xl">{confidence}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-bold">Recommendation</h4>
                  <p>{recommendation}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20">

        <img 
          src="https://images.unsplash.com/photo-1614540527480-1a0818eafcbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2hpbmVzZSUyMEZsb3dlcmluZyUyMENhYmJhZ2V8ZW58MHx8MHx8fDA%3D"
          alt="Fresh Sawi" 
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay pointer-events-none"
        />

        <h2 className="text-4xl font-black text-center">Frequently Asked Questions</h2>
        <div className="mt-12">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border rounded-2xl mb-4 overflow-hidden">
              <button
                className="w-full p-6 flex justify-between items-center text-left"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="font-bold">{faq.question}</span>
                <ChevronDown />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-slate-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="font-bold text-lg">SWAgro</h3>
          <p className="text-slate-400 mt-2">
            Helping urban growers cultivate healthy sawi using smart AI tools.
          </p>
          <p className="text-slate-500 mt-4">© 2026 SWAgro All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  );
}