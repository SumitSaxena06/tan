import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CONFIG } from './config'
import Background from './components/Background'
import BouncyText from './components/BouncyText'
import CoffeeCup from './components/CoffeeCup'
import RunawayButton from './components/RunawayButton'
import Typewriter from './components/Typewriter'

const ORDER = ['hi', 'rjit', 'card', 'meet', 'final']

const screenMotion = {
  initial: { opacity: 0, scale: 0.7, y: 50, rotate: -3 },
  animate: { opacity: 1, scale: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 160, damping: 14 } },
  exit: { opacity: 0, scale: 1.15, filter: 'blur(12px)', transition: { duration: 0.35 } },
}

const Screen = ({ children }) => (
  <motion.section className="screen" {...screenMotion}>
    {children}
  </motion.section>
)

const Btn = ({ className = 'primary', children, ...rest }) => (
  <motion.button
    className={`btn ${className}`}
    whileHover={{ scale: 1.1, rotate: -2 }}
    whileTap={{ scale: 0.92 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    {...rest}
  >
    {children}
  </motion.button>
)

function Progress({ step }) {
  const at = ORDER.indexOf(step)
  if (at < 0) return null
  return (
    <div className="dots" aria-hidden="true">
      {ORDER.map((s, i) => (
        <motion.span
          key={s}
          className="dot"
          animate={{ scale: i === at ? 1.6 : 1, backgroundColor: i <= at ? 'rgba(20,33,61,1)' : 'rgba(20,33,61,.22)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        />
      ))}
    </div>
  )
}

function HiScreen({ onHi, onNo, onDodge }) {
  return (
    <Screen>
      <CoffeeCup />
      <motion.div className="code" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <span className="prompt">&gt;</span> <Typewriter text={CONFIG.codeLine} speed={0.05} />
        <motion.span className="caret" animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} />
      </motion.div>
      <h1><BouncyText text="Hi!" /></h1>
      <div className="row">
        <motion.button
          className="btn primary"
          whileHover={{ scale: 1.12, rotate: -3 }}
          whileTap={{ scale: 0.9 }}
          animate={{ boxShadow: ['0 0 0 0 rgba(58,134,255,.55)', '0 0 0 22px rgba(58,134,255,0)'] }}
          transition={{ boxShadow: { duration: 1.6, repeat: Infinity } }}
          onClick={onHi}
        >
          Hi 👋
        </motion.button>
        <RunawayButton max={CONFIG.dodgeLimit} onDodge={onDodge} onGiveUp={onNo}>
          Not interested
        </RunawayButton>
      </div>
    </Screen>
  )
}

function RjitScreen({ onNext }) {
  const [done, setDone] = useState(false)
  const finish = useCallback(() => setDone(true), [])
  return (
    <Screen>
      <motion.div
        className="big-emoji"
        animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
        style={{ transformOrigin: '70% 70%' }}
      >
        👋
      </motion.div>
      <h2 className="typed"><Typewriter text={CONFIG.rjitLine} onDone={finish} /></h2>
      {done && <Btn onClick={onNext}>Next</Btn>}
    </Screen>
  )
}

function Typing() {
  return (
    <motion.div
      className="bubble typing"
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.6 }}
      style={{ originX: 0 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.i key={i} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} />
      ))}
    </motion.div>
  )
}

function ChatScreen({ onNext, onBack }) {
  const shake = useAnimationControls()
  const msgs = CONFIG.chat
  const [shown, setShown] = useState(0)
  const done = shown >= msgs.length

  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 1400 : 1500)
    return () => clearTimeout(t)
  }, [shown, done])

  return (
    <Screen>
      <motion.div className="chat" animate={shake}>
        <div className="chat-head">
          <div className="avatar">
            {CONFIG.myName[0]}
            <motion.span className="online" animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} />
          </div>
          <div>
            <b>{CONFIG.myName}</b>
            <small>{done ? 'online' : 'typing…'}</small>
          </div>
        </div>
        <div className="chat-body">
          <AnimatePresence>
            {msgs.slice(0, shown).map((m, i) => (
              <motion.div
                key={i}
                className="bubble"
                style={{ originX: 0 }}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              >
                {m}
              </motion.div>
            ))}
            {!done && <Typing key="typing" />}
          </AnimatePresence>
        </div>
      </motion.div>
      {done && (
        <div className="row">
          <Btn onClick={onNext}>Next</Btn>
          <Btn
            className="ghost"
            onClick={() => {
              shake.start({ x: [0, -16, 16, -12, 12, 0], transition: { duration: 0.5 } })
              onBack()
            }}
          >
            Go back
          </Btn>
        </div>
      )}
    </Screen>
  )
}

function MeetScreen({ onSure, onLater }) {
  const [stage, setStage] = useState(0) // 0 typing, 1 ticket, 2 buttons
  const typed = useCallback(() => setStage(1), [])
  return (
    <Screen>
      <motion.div className="big-emoji" animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
        😊
      </motion.div>
      <h2 className="typed">
        <Typewriter text="Thank youuu, it's exciting to know you!" onDone={typed} />
      </h2>
      {stage >= 1 && (
        <motion.div
          className="ticket"
          initial={{ y: 80, rotate: -8, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, rotate: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 130, damping: 12 }}
          onAnimationComplete={() => setStage((s) => Math.max(s, 2))}
        >
          <div className="clock"><span className="hand" /></div>
          <div className="ticket-text">
            <small>Coffee break ☕</small>
            <b>{CONFIG.place}</b>
            <span>{CONFIG.time} sharp</span>
          </div>
        </motion.div>
      )}
      {stage >= 2 && (
        <div className="row">
          <Btn onClick={onSure}>Sure ☕</Btn>
          <Btn className="ghost" onClick={onLater}>Maybe another time</Btn>
        </div>
      )}
    </Screen>
  )
}

function FinalScreen() {
  useEffect(() => {
    const colors = ['#2ec4b6', '#ffb703', '#3a86ff', '#ff7a59']
    const cup = confetti.shapeFromText({ text: '☕', scalar: 3 })
    confetti({ particleCount: 40, spread: 110, origin: { y: 0.6 }, shapes: [cup], scalar: 3 })
    confetti({ particleCount: 150, spread: 110, origin: { y: 0.6 }, colors })
    const end = Date.now() + 3500
    let raf
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0 }, colors })
      confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1 }, colors })
      if (Date.now() < end) raf = requestAnimationFrame(frame)
    }
    frame()
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <Screen>
      <motion.svg width="110" height="110" viewBox="0 0 110 110" aria-hidden="true" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
        <motion.circle cx="55" cy="55" r="48" fill="#2ec4b6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} stroke="#14213d" strokeWidth="5" transition={{ duration: 0.8 }} />
        <motion.path d="M32 57 L48 73 L79 38" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.6 }} />
      </motion.svg>
      <h1><BouncyText text="Coffee plan set!" /></h1>
      <motion.p className="sub" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
        {CONFIG.place} · {CONFIG.time} sharp ⏰
      </motion.p>
      <motion.a
        className="btn primary"
        href={`https://www.snapchat.com/add/${CONFIG.snapchat}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0, boxShadow: ['0 0 0 0 rgba(58,134,255,.55)', '0 0 0 22px rgba(58,134,255,0)'] }}
        transition={{ type: 'spring', delay: 1.8, boxShadow: { duration: 1.6, repeat: Infinity, delay: 2.4 } }}
        whileHover={{ scale: 1.1, rotate: -2 }}
        whileTap={{ scale: 0.92 }}
      >
        We Can Connect on Snap 😎
      </motion.a>
    </Screen>
  )
}

function ByeScreen() {
  return (
    <Screen>
      <div className="big-emoji">🙂</div>
      <h2>No worries at all! Have a great day ✨</h2>
    </Screen>
  )
}

export default function App() {
  const [step, setStep] = useState('hi')
  const [toast, setToast] = useState(null)
  const say = (msg) => setToast({ msg, id: Date.now() })
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <>
      <Background />
      <Progress step={step} />
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ y: -80, opacity: 0, scale: 0.7 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
      <main>
        <AnimatePresence mode="wait">
          {step === 'hi' && <HiScreen key="hi" onHi={() => setStep('rjit')} onNo={() => setStep('bye')} onDodge={say} />}
          {step === 'rjit' && <RjitScreen key="rjit" onNext={() => setStep('card')} />}
          {step === 'card' && <ChatScreen key="card" onNext={() => setStep('meet')} onBack={() => say("Sorry, but can't go back 🤦‍♂️")} />}
          {step === 'meet' && <MeetScreen key="meet" onSure={() => setStep('final')} onLater={() => setStep('bye')} />}
          {step === 'final' && <FinalScreen key="final" />}
          {step === 'bye' && <ByeScreen key="bye" />}
        </AnimatePresence>
      </main>
    </>
  )
}
