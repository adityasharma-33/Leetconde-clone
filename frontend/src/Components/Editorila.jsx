// import { useRef, useState,useEffect } from "react";
// import { Pause, Play } from 'lucide-react';
// function Editorial({problem}){
//     const {secureUrl,thumbnailUrl,duration} = problem;
//     const videoRef = useRef(null);
//     const [isPlaying,setIsPlaying] = useState(false);
//     const [currentTime,setCurrentTime] = useState(0);
//     const [isHovering,setIsHovering] = useState(false);
//     if(secureUrl == undefined){
//         return(
//             <>
//             <p>Currenty video not exits for this problem</p>
//             </>
//         )
//     }
//  const togglePlayPause = () => {
//   if (videoRef.current) {
//     if (isPlaying) {
//       videoRef.current.pause();
//     } else {
//       videoRef.current.play().catch(err => {
//         console.log("Video play failed:", err);
//       });
//     }
//     setIsPlaying(!isPlaying);
//   }
// };

//   // Update current time during playback
//   useEffect(() => {
//     const video = videoRef.current;
    
//     const handleTimeUpdate = () => {
//       if (video) setCurrentTime(video.currentTime);
//     };
    
//     if (video) {
//       video.addEventListener('timeupdate', handleTimeUpdate);
//       return () => video.removeEventListener('timeupdate', handleTimeUpdate);
//     }
//   }, []);

//     return(
//         <>
//         <div className="relative w-full max-w-2xl rounded-xl overflow-hidden shadow-lg">  
          
//           {/* video element */}
//           <video
//           ref={videoRef}
//           src={secureUrl}
//           poster={thumbnailUrl}
//           onClick={togglePlayPause}
//           className="w-full aspect-video bg-black cursor-pointer"/>

//           {/* video Controls Overlay */}
//           <div className="absolute bottom-0 left-0 right-0">
//             <button className="btn btn-circle btn-primary mr-5">
//                 {
//                     isPlaying ? (
//                          <Pause/>
//                     ) : (
//                         <Play/>
//                     )
//                 }
//             </button>
//             {/* progressbar */}
//             <div className="flex items-center w-full mt-2">
//                 <span className="text-white text-sm mt-2">

//                 </span>
//                 <input
//                 className="range range-primary range-xs flex-1"
//                 type="range"
//                 min="0"
//                 value={currentTime}
//                 max={duration}
//                 onChange={(e)=>{
//                     if(videoRef.current){
//                         videoRef.current.currentTime = Number(e.target.value)
//                     }
//                 }}
//                 />
//                 <span
//                 className="text-white text-sm ml-2">
//                     {duration}
//                 </span>

//             </div>



//           </div>
          
          
    
//         </div>
      
//         </>
//     )
// }
// export default Editorial;
import { useRef, useState, useEffect } from "react";
import { Pause, Play } from 'lucide-react';

function Editorial({ problem }) {
  const { secureUrl, thumbnailUrl, duration: initialDuration } = problem;
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration || 0);

  if (!secureUrl) {
    return <p>Currently video does not exist for this problem.</p>;
  }

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => console.log("Video play failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Update current time during playback
  useEffect(() => {
    const video = videoRef.current;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);

    if (video) {
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, []);

  return (
    <div className="relative w-full max-w-2xl rounded-xl overflow-hidden shadow-lg">
      {/* Video element */}
      <video
        ref={videoRef}
        src={secureUrl}
        poster={thumbnailUrl}
        onClick={togglePlayPause}
        className="w-full aspect-video bg-black cursor-pointer"
      />

      {/* Video Controls Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 flex flex-col">
        <div className="flex items-center">
          <button onClick={togglePlayPause} className="btn btn-circle btn-primary mr-5">
            {isPlaying ? <Pause /> : <Play />}
          </button>
          <input
            type="range"
            className="range range-primary range-xs flex-1"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={(e) => {
              if (videoRef.current) {
                videoRef.current.currentTime = Number(e.target.value);
                setCurrentTime(Number(e.target.value));
              }
            }}
          />
          <span className="text-white text-sm ml-2">
            {Math.floor(currentTime)}/{Math.floor(duration)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Editorial;
