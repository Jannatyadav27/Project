import React, { useState, useEffect } from 'react';

const HeroSec = () => {
  const [highlightWord, setHighlightWord] = useState("Sprint");
  const [fadeClass, setFadeClass] = useState("fade-in");
  const words = ["Start", "Grow", "Sprint"]; 
  let wordIndex = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeClass("fade-out"); 

      setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length; 
        setHighlightWord(words[wordIndex]);
        setFadeClass("fade-in"); 
      }, 500); 
    }, 2500); 

    return () => clearInterval(interval); 
  }, []);

  return (
    <section style={styles.heroContainer}>
      <div style={styles.heroContent}>
        <h1 style={styles.heroTitle}>
          What is your <span style={styles.credibilityScore}>Credibility Score</span>
          <span style={styles.questionMark}>?</span>
        </h1>
        <p style={styles.heroSubtitle}>
          See where you stand to{" "}
          <span style={styles.highlightTextContainer}>
            <span className={fadeClass} style={styles.highlightText}>
              {highlightWord}
            </span>
          </span>
        </p>
        <p style={styles.heroDescription}>
          Means, this isn't just a score; it's your professional passport in the competition-driven marketplace of opportunities. 
          Your Credibility Score is more than just a number, it's a dynamic blueprint of your professional potential, meticulously crafted to unveil your true market value.
        </p>
      </div>
      {/* Circles */}
      <div style={{ ...styles.circle, ...styles.largeCircle }}></div>
      <div style={{ ...styles.circle, ...styles.mediumCircle }}></div>
      <div style={{ ...styles.circle, ...styles.smallCircle }}></div>
    </section>
  );
};

const styles = {
  heroContainer: {
    backgroundColor: '#1B1B1B',
    color: '#fff',
    padding: '100px 20px',
    textAlign: 'left', 
    position: 'relative',
    height: '130vh',
    display: 'flex',
    alignItems: 'center', 
  },
  heroContent: {
    maxWidth: '800px',
    marginLeft: '50px', 
    zIndex: 2,
    position: 'relative',
  },
  heroTitle: {
    fontSize: '4.1rem',
    fontWeight: '700',
    lineHeight: '0.7',
    marginBottom: '30px',
    display: 'inline-block',
  },
  credibilityScore: {
    color: '#FFCE31', 
    fontSize: '5.1rem',
    fontWeight: '900',
  },
  questionMark: {
    fontSize: '8.5rem',
    fontWeight: '700',
    color: '#fff',
    position: 'relative',
    left: '20px', 
    transform: 'rotate(180deg)', 
    width: '50px',
    height: '50px', 
    display: 'inline-block',
    textAlign: 'center',
    top:'100px',
  },
  heroSubtitle: {
    fontSize: '2rem',
    marginBottom: '30px',
    fontWeight: '900',
  },
  highlightTextContainer: {
    display: 'inline-block',
    border: '2px solid #FFCE31', 
    padding: '0px 10px', 
    borderRadius: '5px', 
    transition: 'opacity 0.5s ease', 
    zIndex: 1, 
    backgroundColor: '#FFCE31',
    width: '120px',
  },
  highlightText: {
    color: 'black', 
    display: 'inline-block',
    fontWeight: 800,
    opacity: 1, 
    transition: 'opacity 0.5s ease', 
    fontSize: '1.9rem',
  },
  heroDescription: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: '#ccc', 
    maxWidth: '900px',
    margin: '80px 0',
  },
  circle: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'white',
    boxShadow: '0 0 80px rgba(255, 255, 255, 0.9)',
  },
  largeCircle: {
    width: '350px',
    height: '350px',
    top: '500px',
    right: '150px',
  },
  mediumCircle: {
    width: '200px',
    height: '200px',
    top: '180px',
    right: '130px',
    },
  smallCircle: {
    width: '100px',
    height: '100px',
    top: '30px',
    right: '400px',
   },
  // Responsive styles
  '@media (max-width: 1200px)': {
    heroContainer: {
      height: '100vh', 
      padding: '60px 20px', 
    },
    heroTitle: {
      fontSize: '3.5rem', 
    },
    credibilityScore: {
      fontSize: '4.5rem',
    },
    questionMark: {
      fontSize: '6rem', 
      left: '15px', 
    },
    heroSubtitle: {
      fontSize: '1.8rem', 
    },
    heroDescription: {
      fontSize: '1rem', 
    },
    circle: {
      boxShadow: '0 0 80px rgba(255, 255, 255, 0.9)',
    },
  },
  '@media (max-width: 768px)': {
    heroContainer: {
      height: 'auto',
      padding: '40px 15px',
    },
    heroTitle: {
      fontSize: '2.5rem',
    },
    credibilityScore: {
      fontSize: '3rem', 
    },
    questionMark: {
      fontSize: '5rem', 
      left: '10px', 
    },
    heroSubtitle: {
      fontSize: '1.4rem', 
    },
    heroDescription: {
      fontSize: '0.9rem', 
    },
    largeCircle: {
      width: '250px', 
      height: '250px',
      top: '350px',
      right: '100px',
      boxShadow: '0 0 80px rgba(255, 255, 255, 0.9)',
    },
    mediumCircle: {
      width: '150px',
      height: '150px',
      top: '100px',
      right: '50px',
      boxShadow: '0 0 80px rgba(255, 255, 255, 0.9)',
    },
    smallCircle: {
      width: '80px',
      height: '80px',
      top: '10px',
      right: '250px',
      boxShadow: '0 0 80px rgba(255, 255, 255, 0.9)',
    },
  },
};

export default HeroSec;
