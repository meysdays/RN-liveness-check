import { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useFrameProcessor,
} from "react-native-vision-camera";
import { Worklets } from "react-native-worklets-core";
import { useFaceDetector } from "react-native-vision-camera-face-detector";
import { useLivenessCheck } from "../component/liveness-check";
import { FaceIcon, VideoIcon } from "../icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useIsFocused } from "@react-navigation/native";

export default function HomeScreen() {
  const device = useCameraDevice("back");
  const { hasPermission, requestPermission } = useCameraPermission();
  const [isCameraActive, setIsCameraActive] = useState(true);
  const isFocused = useIsFocused()

  const {
    state,
    // updateFaceCentered,
    updateFaceDetected,
    completeBlinkChallenge,
    completeLeftTurnChallenge,
    completeRightTurnChallenge,
  } = useLivenessCheck();

  const blinkStartedRef = useRef(false);
  const closedFrameCountRef = useRef(0);
  const blinkCompletedRef = useRef(false);
  const leftTurnCompletedRef = useRef(false);
  const rightTurnCompletedRef = useRef(false);

  const { detectFaces } = useFaceDetector({
    performanceMode: "accurate",
    classificationMode: "all",
  });

  // useEffect(() => {
  //   if (rightTurnCompletedRef.current) {
  //     router.push("/(tabs)/dashboard")
  //   }
  // }, [rightTurnCompletedRef.current]);

  useEffect(() => {
    if (state.hasTurnedRight) {
      setIsCameraActive(false)
      const timer = setTimeout(() => {
        router.navigate("/(tabs)/dashboard");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [state.hasTurnedRight]);

  // const onFacesDetected = Worklets.createRunOnJS((faces: any[]) => {
  //   const face = faces?.[0];

  //   if (!face) {
  //     updateFaceDetected(false);
  //     return;
  //   }

  //   updateFaceDetected(true);

  //   const leftEye = face.leftEyeOpenProbability;
  //   const rightEye = face.rightEyeOpenProbability;

  //   const eyesClosed = leftEye < 0.4 && rightEye < 0.4;

  //   const eyesOpened = leftEye > 0.8 && rightEye > 0.8;

  //   if (eyesClosed) {
  //     blinkRef.current = true;
  //   }

  //   if (blinkRef.current && eyesOpened) {
  //     completeBlinkChallenge();
  //   }
  // });

  const onFacesDetected = Worklets.createRunOnJS((faces: any[]) => {
    if (rightTurnCompletedRef.current) return;

    const face = faces?.[0];

    if (!face) {
      updateFaceDetected(false);
      closedFrameCountRef.current = 0;
      blinkStartedRef.current = false;
      return;
    }

    updateFaceDetected(true);

    // const bounds = face.bounds;

    // const faceCenterX = bounds.x + bounds.width / 2;
    // const faceCenterY = bounds.y + bounds.height / 2;

    // const frameCenterX = 200;
    // const frameCenterY = 200;

    // const tolerance = 60;

    // const isCentered =
    //   Math.abs(faceCenterX - frameCenterX) < tolerance &&
    //   Math.abs(faceCenterY - frameCenterY) < tolerance;

    // faceCentered.current = true;
    // updateFaceCentered(isCentered);

    const leftEye = face.leftEyeOpenProbability ?? 1;
    const rightEye = face.rightEyeOpenProbability ?? 1;

    const eyesClosed = leftEye < 0.35 && rightEye < 0.35;

    const eyesOpened = leftEye > 0.75 && rightEye > 0.75;

    if (eyesClosed) {
      closedFrameCountRef.current += 1;
    } else {
      if (!blinkStartedRef.current) {
        closedFrameCountRef.current = 0;
      }
    }

    if (closedFrameCountRef.current >= 2) {
      blinkStartedRef.current = true;
    }

    if (blinkStartedRef.current && eyesOpened) {
      blinkCompletedRef.current = true;
      completeBlinkChallenge();
    }

    const yawAngle = face.yawAngle ?? 0;
    console.log("Yaw:", yawAngle);

    if (
      blinkCompletedRef.current &&
      !leftTurnCompletedRef.current &&
      yawAngle < -12
    ) {
      leftTurnCompletedRef.current = true;
      completeLeftTurnChallenge();
    }

    if (
      leftTurnCompletedRef.current &&
      !rightTurnCompletedRef.current &&
      yawAngle > 12
    ) {
      rightTurnCompletedRef.current = true;
      completeRightTurnChallenge();
    }
  });

  const frameProcessor = useFrameProcessor((frame) => {
    "worklet";

    const faces = detectFaces(frame);

    onFacesDetected(faces);
  }, []);

  // if (!hasPermission || !device) {
  //   return (
  //     <View style={styles.center}>
  //       <Text>Loading camera...</Text>
  //     </View>
  //   );
  // }

  return (
    <SafeAreaView className="">
      <View className="h-screen bg-[#F5F7FB] px-6 pt-16">
        <View className="items-center">
          <View className="p-2.5 rounded-full mb-2 bg-gray-300">
            <FaceIcon />
          </View>
          <Text className="text-3xl font-bold text-[#0B2341]">
            Identity Verification
          </Text>

          <Text className="text-black mt-2 text-center">
            We need to perform a quick liveness check
          </Text>

          <View className="mt-4 rounded-full bg-blue-100 px-4 py-2">
            <Text className="text-blue-700 font-medium">
              {state.instruction}
            </Text>
          </View>
        </View>

        <View className="flex-1 justify-center items-center">
          {!hasPermission || !device ? (
            <View className="border-6 border-blue-600 p-24 rounded-full bg-gray-300">
              <VideoIcon />
            </View>
          ) : (
            <View className="w-72 h-72 rounded-full border-[6px] border-blue-600 overflow-hidden bg-blue-50">
              <Camera
                style={{ width: "100%", height: "100%" }}
                device={device}
                isActive= {isFocused && isCameraActive}
                frameProcessor={frameProcessor}
              />
            </View>
          )}
        </View>

        <View className="items-center mb-10">
          <View className="bg-yellow-200 rounded-2xl px-6 py-4">
            <Text className="text-yellow-900 font-semibold">
              {state.instruction}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => requestPermission()}
            disabled={hasPermission}
            className={`mt-8 w-full rounded-2xl py-4 ${
              hasPermission ? "bg-gray-300" : " bg-blue-600"
            }`}
          >
            <Text className="text-center text-white font-bold">
              {hasPermission? "Verifying..." : "Start Verification"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
