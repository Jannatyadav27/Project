import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

const feat1 = [
   {
      main: 'CREDIBILITY',
      para: 'Hire the Candidate with highest',
      vid: '/vid1.mp4',
   },
   {
      main: 'UNIQUE',
      para: 'Know whatever it takes to be',
      vid: '/vid1.mp4',
   },
   {
      main: 'VALUE',
      para: 'Let the core know what is yours',
      vid: '/vid1.mp4',
   }
]

export default function FeatureSec() {

   const headingVariants = {
      offscreen: {
         y: 300,
         opacity: 0.5,
      },
      onscreen: {
         y: 0,
         opacity: 1,
         transition: {
            type: "spring",
            bounce: 0.2,
            duration: 2
         }
      }
   };
   const subHeadingVariants = {
      offscreen: {
         y: -400,
         opacity: 0.5,
      },
      onscreen: {
         y: 0,
         opacity: 1,
         transition: {
            type: "spring",
            bounce: 0.2,
            duration: 2
         }
      }
   };

   const feat2Variants = {
      offscreen: {
         y: 600,
         opacity: 0.8,
      },
      onscreen: {
         y: 0,
         opacity: 1,
         transition: {
            type: "spring",
            bounce: 0.25,
            duration: 2.5
         }
      }
   };

   useEffect(() => {
      const videos = document.querySelectorAll('video');
      videos.forEach(video => {
         video.play();
      });
   }, []);

   return (
      <div>
         <motion.div 
            initial="offscreen"
            viewport={{ once: true, amount: 0.08 }}
            whileInView='onscreen'
            style={styles.container}>
            <img
               src="/PerspectiveGrid.svg"
               alt="BG Grid"
               style={styles.bgGrid}
            />
            <div style={styles.textContainer}>
               <motion.h2 variants={headingVariants} style={styles.heading}>Experience the power of Data  Driven
                  <span style={{
                     fontWeight: '900',
                     paddingLeft: '10px',
                     textDecoration: 'underline',
                  }}>CREDIBILITY</span>
               </motion.h2>
               <motion.p variants={subHeadingVariants} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  textAlign: 'center',
                  fontWeight: '600',
                  maxWidth: '790px',
                  padding: '10px 0',
                  margin: '20px auto',
                  color: '#000000',
               }}>
                  We promise to Transform your career journey with our Dynamic Premium AI Platform. We don't just connect you with opportunities—we open doors to your dream career with unprecedented ease and precision.
               </motion.p>
            </div>

            <div style={styles.featureContainer}>
               {feat1.map((feat, index) => (
                  <div key={index}
                     className='!w-full !md:w-[1090px]'
                     style={{...styles.card1,
                        transform: `translateZ(${-index*10}px) translateX(calc(-50% + ${index*30}px)) translateY(${index*20}px)`,
                        animation: `moveCard1 12s ease-in-out infinite`,
                        animationDelay: `${index * 4}s`
                     }}>
                     <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                     }}>
                        <p style={{
                           fontWeight: '900',
                           fontSize: '40px',
                           color: '#fff',
                           textAlign: 'center',
                           padding: '10px 50px',
                        }}>{feat.para}</p>
                        <span style={{
                           fontWeight: '900',
                           padding: '10px',
                           backgroundColor: '#FFCB47',
                           fontSize: '38px',
                           borderRadius: '5px',
                        }}>{feat.main}</span>
                     </div>
                     <video style={styles.featVid} src={feat.vid} autoPlay loop muted></video>
                  </div>
               ))}
            </div>
         </motion.div>
         <motion.div 
            initial="offscreen"
            viewport={{ once: true, amount: 0.08 }}
            whileInView='onscreen'
            style={{ ...styles.container, backgroundColor: '#1b1b1b', boxShadow: '0px -40px 70px #1b1b1b' }}
         >
            <motion.div variants={feat2Variants}>
               <div style={styles.textContainer}>
                  <div style={{
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     marginBottom: '40px',
                  }}>
                     <svg width={55} height={55} fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"/>
                     </svg>
                     <svg width={36} height={36} fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"/>
                     </svg>
                  </div>
                  <h2 style={{ ...styles.heading, color: '#fff', fontWeight: '500', maxWidth: '666px', margin: '0 auto' }}>The score you didn’t know you needed</h2>
               </div>
               <div style={{...styles.featureContainer, minHeight: '422px'}}>
                  <div style={{...styles.card2,
                        transform: 'translateZ(-40px) translateX(-50%) translateY(0px)',
                        animation: `moveCard2 12s ease-in-out infinite`,
                     }}>
                     <div style={{
                        width: '50%',
                        fontWeight: '700',
                        color: '#1b1b1b',
                        textAlign: 'center',
                        padding: '30px 20px',
                     }}>
                        <h2 style={{
                           fontSize: '41px',
                           margin: '10px 0 30px',
                        }}>Community Growth</h2>
                        <p style={{
                           fontSize: '21px',
                        }}>
                           Join a thriving network of ambitious professionals through the Hustlers Fellowship. Connect, learn, and grow with like-minded individuals, accelerating your career through networking and collaboration.
                        </p>
                     </div>
                     <div style={styles.card2Right}>
                        <img src='/image6.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '470px',
                           top: '10px',
                           left: '10px',
                           objectFit: 'cover',
                        }} />
                        <img src='/image7.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '290px',
                           top: '180px',
                           left: '25px',
                           objectFit: 'cover',
                        }} />
                        <svg style={{
                           ...styles.bgSvg,
                           top: '150px',
                           left: '20px',
                        }} width="155" height="157" viewBox="0 0 155 157" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M72.7835 1.88131C94.3003 7.34728 93.2669 36.4642 108.269 51.8105C121.73 65.5808 149.482 66.6401 153.843 84.8008C158.469 104.072 144.052 123.143 128.663 136.751C113.655 150.021 93.4765 155.651 72.7835 156.475C50.9718 157.343 26.7863 156.25 11.9037 141.4C-2.70852 126.82 1.17489 104.727 0.950296 84.8008C0.721861 64.5332 -3.06082 42.7887 10.6143 27.003C25.3484 9.99494 50.1242 -3.87489 72.7835 1.88131Z" fill="#51472E" />
                        </svg>
                        <svg style={{
                           ...styles.bgSvg,
                           right: '20px',
                           bottom: '20px',
                        }} width="165" height="155" viewBox="0 0 165 155" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M68 15.6356C93.3144 13.8523 119.081 -9.00936 140.416 4.72758C162.559 18.9843 167.748 51.1381 163.495 77.1219C159.701 100.3 138.313 114.382 120.05 129.156C104.469 141.759 87.9973 153.028 68 154.369C46.5225 155.809 20.911 154.196 8.46683 136.637C-3.49773 119.755 13.8199 97.8039 13.2539 77.1219C12.6531 55.1651 -9.49061 30.6658 5.11776 14.2589C19.6088 -2.01625 46.2586 17.1673 68 15.6356Z" fill="#51472E" />
                        </svg>
                     </div>
                  </div>
                  <div style={{...styles.card2, background: 'linear-gradient(90deg, #EE9464 0%, #4A2D1E 100%)',
                          transform: 'translateZ(-20px) translateX(-50%) translateY(35px)',
                          animation: `moveCard2 12s ease-in-out infinite`,
                          animationDelay: `4s`
                       }}>
                     <div style={{
                        width: '50%',
                        fontWeight: '700',
                        color: '#1b1b1b',
                        textAlign: 'center',
                        padding: '30px 20px',
                     }}>
                        <h2 style={{
                           fontSize: '41px',
                           margin: '10px 0 30px',
                        }}>Opportunity Matchmaking</h2>
                        <p style={{
                           fontSize: '21px',
                        }}>
                           Find jobs that truly match your skills! Our intelligent matchmaking system connects you with the right opportunities, ensuring you land roles that align with your expertise and career goals.
                        </p>
                     </div>
                     <div style={{ ...styles.card2Right, backgroundColor: '#76513D' }}>
                        <img src='/image5.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '390px',
                           top: '10px',
                           left: '20px',
                           objectFit: 'cover',
                        }} />
                        <img src='/image4.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '160px',
                           bottom: '5px',
                           right: '60px',
                           objectFit: 'cover',
                        }} />
                        <svg style={{
                           ...styles.bgSvg,
                           right: '40px',
                           top: '120px',
                        }} width="260" height="240" viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M145.905 1.09351C174.915 -2.22521 206.089 9.71943 223.974 32.7849C240.61 54.2402 226.829 83.9755 230.971 110.801C236.714 148.002 274.003 186.405 252.46 217.283C231.121 247.867 182.208 241.331 145.905 232.725C116.732 225.808 103.158 195.736 80.2146 176.447C52.9046 153.486 -0.133826 146.452 0.888594 110.801C1.9171 74.9373 55.25 70.4674 83.875 48.8122C105.503 32.4506 118.955 4.1766 145.905 1.09351Z" fill="#4B1010" fill-opacity="0.24" />
                        </svg>
                        <svg style={{
                           ...styles.bgSvg,
                           left: '40px',
                           top: '80px',
                        }} width="158" height="133" viewBox="0 0 158 133" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M70.934 3.05686C86.7288 3.98422 102.215 3.97078 115.638 12.3302C133.633 23.5372 158.539 35.8009 157.455 56.9408C156.369 78.1167 127.296 83.2682 111.287 97.2096C97.3149 109.377 89.3332 129.976 70.934 132.286C51.32 134.749 32.4502 123.226 18.9661 108.8C5.93107 94.8549 0.194793 76.0086 0.507725 56.9408C0.815123 38.2103 5.74339 18.1508 20.6408 6.75258C34.5087 -3.85789 53.4893 2.03263 70.934 3.05686Z" fill="#4B1010" fill-opacity="0.24" />
                        </svg>
                     </div>
                  </div>
                  <div style={{...styles.card2, background: 'linear-gradient(90deg, #92DF4F 0%, #27361A 100%)',
                          transform: 'translateZ(0px) translateX(-50%) translateY(70px)',
                          animation: `moveCard2 12s ease-in-out infinite`,
                          animationDelay: `8s`
                       }}>
                     <div style={{
                        width: '50%',
                        fontWeight: '700',
                        color: '#1b1b1b',
                        textAlign: 'center',
                        padding: '10px 20px',
                     }}>
                        <h2 style={{
                           fontSize: '41px',
                           margin: '10px 0 30px',
                        }}>Credibility Score</h2>
                        <p style={{
                           fontSize: '21px',
                        }}>
                           Your credibility score reflects your skills, achievements, and professional impact. It helps showcase your potential, making it easier for recruiters and opportunities to find you.
                        </p>
                     </div>
                     <div style={{ ...styles.card2Right, backgroundColor: '#3F552B' }}>
                        <img src='/image2.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '460px',
                           top: '10px',
                           objectFit: 'cover',
                           zIndex: '6',
                        }} />
                        <img src='/image3.png' alt='image6' style={{
                           ...styles.featImage,
                           width: '390px',
                           bottom: '20px',
                           right: '10px',
                           objectFit: 'cover',
                           zIndex: '4',
                        }} />
                        <svg style={{
                           ...styles.bgSvg,
                           left: '100px',
                           top: '250px',
                        }} width="85" height="81" viewBox="0 0 85 81" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M59.5835 0.89386C70.8884 2.6914 79.7448 12.553 83.317 23.9951C86.9167 35.525 84.1921 48.8205 78.0069 59.9047C72.2451 70.23 62.559 78.0958 51.7655 80.5364C42.2834 82.6805 34.215 76.5042 26.208 71.6175C19.2967 67.3994 13.415 62.3048 9.627 54.8189C4.79891 45.2775 -3.57171 33.993 2.17232 24.1174C7.95494 14.1755 22.1287 19.9839 32.2759 15.8792C42.1617 11.8803 49.5243 -0.705621 59.5835 0.89386Z" fill="#6B8654" fill-opacity="0.47" />
                        </svg>
                        <svg style={{
                           ...styles.bgSvg,
                           left: '40px',
                           top: '14px',
                        }} width="145" height="116" viewBox="0 0 145 116" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M26.4957 5.37841C47.0126 3.38931 114 -4.8851 130.231 5.37835C146.886 15.9103 145.544 36.2332 144.068 53.2058C142.714 68.7818 135.812 83.4385 122.455 94.7947C108.663 106.521 90.7031 115.144 70.617 115.656C49.9451 116.183 28.4309 110.395 15.3758 97.525C3.1632 85.486 4.30302 56.5221 5.90629 41.0533C7.33102 27.307 -6.78523 14.6835 5.90642 5.37835C18.2018 -3.63626 9.95987 6.98156 26.4957 5.37841Z" fill="#6B8654" fill-opacity="0.47" />
                        </svg>
                        <svg style={{
                           ...styles.bgSvg,
                           right: '20px',
                           top: '60px',
                        }} width="123" height="120" viewBox="0 0 123 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M57.1513 6.45044C75.2618 4.38712 95.4463 -5.62804 109.773 5.01838C124.475 15.9433 123.291 37.0245 121.988 54.6304C120.792 70.7877 114.7 85.9912 102.91 97.7712C90.7351 109.935 74.8816 118.88 57.1513 119.411C38.9039 119.958 19.913 113.953 8.38902 100.603C-2.39122 88.1151 -0.184722 70.6764 1.23051 54.6304C2.48814 40.3712 4.6728 25.3684 15.8759 15.7161C26.7293 6.36508 42.5548 8.11341 57.1513 6.45044Z" fill="#6B8654" fill-opacity="0.47" />
                        </svg>
                     </div>
                  </div>
               </div>
            </motion.div>
         </motion.div>
      </div>
   )
}

const styles = {
   container: {
      backgroundColor: '#fff',
      color: '#1B1B1B',
      fontFamily: 'Poppins, sans-serif',
      padding: '100px 70px',
      position: 'relative',
      overflow: 'hidden',
   },
   bgGrid: {
      display: 'block',
      position: 'absolute',
      top: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      minWidth: '1000px',
      zIndex: '1',
   },
   textContainer: {
      position: 'relative',
      zIndex: '10',
   },
   heading: {
      fontSize: '38px',
      fontWeight: '600',
      textAlign: 'center',
   },
   featureContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      margin: '100px auto',
      position: 'relative',
      transformStyle: 'preserve-3d',
      perspective: '400px',
      transformOrigin: 'center top',
      minHeight: '328px',
      zIndex: '10',
   },
   card1: {
      width: '1090px',
      maxWidth: '1090px',
      height: '328px',
      backgroundColor: '#1b1b1b',
      borderRadius: '80px',
      border: '3px solid #000',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      // position: 'relative',
      zIndex: '10',
      overflow: 'hidden',
      position: 'absolute',
      left: '50%',
   },
   featVid: {
      width: '50%',
      height: '100%',
      objectFit: 'cover',
      border: '5px solid #000',
      borderRadius: '30px 80px 80px 30px',
      display: 'block',
   },
   card2: {
      width: '996px',
      height: '422px',
      background: 'linear-gradient(90deg, #F4C753 0%, #282213 100%)',
      borderRadius: '42px',
      display: 'flex',
      justifyContent: 'space-between',
      margin: '10px auto',
      position: 'absolute',
      left: '50%',
      transform: 'translateZ(-60px) translateX(-50%) translateY(0px)',
   },
   card2Right: {
      width: '50%',
      height: '100%',
      backgroundColor: '#675E49',
      borderRadius: '42px',
      position: 'relative',
   },
   featImage: {
      position: 'absolute',
      objectFit: 'cover',
      zIndex: 10,
   },
   bgSvg: {
      position: 'absolute',
      zIndex: 1,
   }
}