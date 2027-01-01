import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { LazyMotion, MotionConfig, domMax } from "motion/react"

import App from "@/App"
import "@/index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <App />
      </LazyMotion>
    </MotionConfig>
  </StrictMode>
)
