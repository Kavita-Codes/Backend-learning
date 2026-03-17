import { useEffect, useRef, useState } from "react";
import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";

export default function FaceExpression() {

  const videoRef = useRef(null);
  const faceLandmarkerRef = useRef(null);

  const [emotion, setEmotion] = useState("Click Detect");

  // CAMERA FUNCTION
  const startCamera = async () => {

    const stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    videoRef.current.srcObject = stream;

    videoRef.current.onloadeddata = () => {
      videoRef.current.play();
    };
  };

  // DETECT FUNCTION
  const detectExpression = () => {

    const results = faceLandmarkerRef.current.detectForVideo(
      videoRef.current,
      performance.now()
    );

    if (results.faceLandmarks.length === 0) {
      setEmotion("No Face");
      return;
    }

    const lm = results.faceLandmarks[0];

    const leftMouth = lm[61];
    const rightMouth = lm[291];
    const upperLip = lm[13];
    const lowerLip = lm[14];

    const mouthWidth = Math.abs(leftMouth.x - rightMouth.x);
    const mouthOpen = Math.abs(upperLip.y - lowerLip.y);

    if (mouthWidth > 0.06 && mouthOpen > 0.015) {
      setEmotion("Happy 😊");
    }
    else if (mouthOpen > 0.05) {
      setEmotion("Surprised 😲");
    }
    else if (mouthWidth < 0.035) {
      setEmotion("Sad 😔");
    }
    else {
      setEmotion("Neutral 😐");
    }
  };

  useEffect(() => {

    const loadModel = async () => {

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
      );

      const faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
        },
        runningMode: "VIDEO",
        numFaces: 1
      });

      faceLandmarkerRef.current = faceLandmarker;

      startCamera();
    };

    loadModel();

  }, []);

  return (
    <div style={{ textAlign: "center" }}>

      <h2>Emotion: {emotion}</h2>

      <button
        onClick={detectExpression}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer"
        }}
      >
        Detect Expression
      </button>

      <br />

      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ width: "500px", borderRadius: "10px" }}
      />

    </div>
  );
}