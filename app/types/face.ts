export interface FaceChallengeState {
  faceDetected: boolean
  faceCentered: boolean
  hasBlinkCompleted: boolean
  hasTurnedLeft: boolean
  hasTurnedRight: boolean
  instruction: string
  challengeText: string
}