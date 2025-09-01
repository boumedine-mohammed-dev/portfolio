'use client'
import HeroSection from "./_componants/HeroSection";
import About from "./_componants/About";
import Skills from "./_componants/Skills";
import Project from "./_componants/Project";
import TestimonialsGrid from "./_componants/Testimonials Section";
import Footer from "./_componants/Footer";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import db from "./config/Firebase";
import ContactForm from "./_componants/contact";
import NavBar from "./_componants/NavBar";
import Loading from "./_componants/Loading";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [images, setImages] = useState([]);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const getAllData = async () => {
    try {
      setLoadingProgress(30); // Update progress
      const querySnapshot = await getDocs(collection(db, "testimonials"));
      const newData = [];
      querySnapshot.forEach((doc) => {
        newData.push(doc.data());
      });
      setData(newData);
      setLoadingProgress(70); // Update progress
      return newData;
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      setLoadingProgress(70); // Still update progress even on error
      return [];
    }
  };

  const fetchImages = async () => {
    try {
      setLoadingProgress(10); // Update progress
      const res = await fetch("/api/Getimages");
      const data = await res.json();
      setImages(data.images || []);
      setLoadingProgress(50); // Update progress
      return data.images || [];
    } catch (error) {
      console.error("Error fetching images:", error);
      setLoadingProgress(50); // Still update progress even on error
      return [];
    }
  };

  useEffect(() => {
    const loadAllData = async () => {
      setLoadingProgress(5);

      // Load data in parallel for better performance
      await Promise.all([
        fetchImages(),
        getAllData()
      ]);

      setLoadingProgress(90);

      // Simulate final loading steps
      setTimeout(() => {
        setLoadingProgress(100);
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }, 1000);
    };

    loadAllData();
  }, []);

  const handleLoadingComplete = () => {
    // This will be called when the loading animation completes
    console.log("Loading animation completed");
  };

  return (
    <div className="min-h-screen">
      {isLoading && (
        <Loading
          onLoadingComplete={handleLoadingComplete}
          progress={loadingProgress}
        />
      )}
      {!isLoading && (
        <div>
          <NavBar />
          <HeroSection />
          <About />
          <Skills />
          <Project />
          <TestimonialsGrid data={data} images={images} />
          <ContactForm />
          <Footer />
        </div>
      )}
    </div>
  );
}