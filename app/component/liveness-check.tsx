import { useState } from "react"
import { FaceChallengeState } from "../types/face"

export const useLivenessCheck = () => {
  const [state, setState] = useState<FaceChallengeState>({
    faceDetected: false,
    hasBlinkCompleted: false,
    hasTurnedLeft: false,
    hasTurnedRight: false,
    faceCentered: false,
    challengeText: "Blink twice if you are safe",
    instruction: "Position your face in the frame",
  })


  const updateFaceCentered = (centered: boolean) => {
  setState((prev) => ({
    ...prev,
    faceCentered: centered,
    instruction: centered
      ? "Face centered successfully"
      : "Center your face in the frame",
  }))
}

  const updateFaceDetected = (detected: boolean) => {
    setState((prev) => ({
      ...prev,
      faceDetected: detected,
      instruction: detected
        ? prev.hasBlinkCompleted
          ? prev.hasTurnedLeft
            ? "Turn your head right"
            : "Turn your head left"
          : "Blink your eyes"
        : "Position your face in the frame",
    }))
  }

  const completeBlinkChallenge = () => {
    setState((prev) => ({
      ...prev,
      hasBlinkCompleted: true,
    //   instruction: "Turn your head left",
    }))
  }

  const completeLeftTurnChallenge = () => {
    setState((prev) => ({
      ...prev,
      hasTurnedLeft: true,
    //   instruction: "Turn your head right",
    }))
  }

  const completeRightTurnChallenge = () => {
    setState((prev) => ({
      ...prev,
      hasTurnedRight: true,
      instruction: "Liveness check completed",
    }))
  }

  return {
    state,
    updateFaceCentered,
    updateFaceDetected,
    completeBlinkChallenge,
    completeLeftTurnChallenge,
    completeRightTurnChallenge
  }
}