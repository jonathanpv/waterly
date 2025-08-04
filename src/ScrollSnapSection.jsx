import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const aiCompanies = [
  {
    name: 'OpenAI',
    avatar: '🤖',
    content: (
      <>
        <h3><strong>GPT Revolution</strong></h3>
        <ol>
          <li><em >ChatGPT</em> - The conversational breakthrough</li>
          <li><strong  >DALL-E</strong> - Visual imagination unleashed</li>
          <li><em>Codex</em> - Programming assistant supreme</li>
        </ol>
        <blockquote>
          "In silicon dreams we chase the light,<br/>
          Where language flows like water bright"
        </blockquote>
        <ul>
          <li>Founded in 2015</li>
          <li><strong><em>$100B+ valuation</em></strong></li>
          <li><em>Leading the AGI race</em></li>
        </ul>
      </>
    )
  },
  {
    name: 'Anthropic',
    avatar: '🧠',
    content: (
      <>
        <h3><strong>Constitutional AI</strong></h3>
        <ol>
          <li><em>Claude</em> - Helpful, harmless, honest</li>
          <li><strong>Safety First</strong> - AI alignment pioneer</li>
          <li><em>Research Focus</em> - Responsible scaling</li>
        </ol>
        <blockquote>
          "Constitutional by design we stand,<br/>
          Safety guides our steady hand"
        </blockquote>
        <ul>
          <li>Founded by <strong>former OpenAI</strong> team</li>
          <li><strong><em>$25B valuation</em></strong></li>
          <li><em>Claude 3.5 Sonnet excellence</em></li>
        </ul>
      </>
    )
  },
  {
    name: 'xAI',
    avatar: '⚡',
    content: (
      <>
        <h3><strong>Grok & Truth</strong></h3>
        <ol>
          <li><em>Real-time knowledge</em> - X integration</li>
          <li><strong>Uncensored AI</strong> - Free speech focus</li>
          <li><em>Supercomputer</em> - Colossus cluster</li>
        </ol>
        <blockquote>
          "Grok the universe we seek,<br/>
          Truth in every word we speak"
        </blockquote>
        <ul>
          <li>Founded by <strong><em>Elon Musk</em></strong></li>
          <li><em>$24B valuation</em></li>
          <li><strong>Anti-woke</strong> positioning</li>
        </ul>
      </>
    )
  },
  {
    name: 'Google',
    avatar: '🌐',
    content: (
      <>
        <h3><strong>Search to Intelligence</strong></h3>
        <ol>
          <li><em>Gemini</em> - Multimodal powerhouse</li>
          <li><strong>Bard</strong> - Conversational search</li>
          <li><em>TPU Hardware</em> - Custom AI chips</li>
        </ol>
        <blockquote>
          "From search to stars we've always aimed,<br/>
          Bard and Gemini now are named"
        </blockquote>
        <ul>
          <li><strong><em>$2T market cap</em></strong></li>
          <li><em>DeepMind acquisition</em></li>
          <li><strong>AI-first</strong> transformation</li>
        </ul>
      </>
    )
  },
  {
    name: 'Meta',
    avatar: '🔮',
    content: (
      <>
        <h3><strong>Open Source Leader</strong></h3>
        <ol>
          <li><em>Llama Models</em> - Free for all</li>
          <li><strong>Reality Labs</strong> - VR/AR future</li>
          <li><em>Social AI</em> - Connecting humanity</li>
        </ol>
        <blockquote>
          "Llama runs both far and wide,<br/>
          Open source our chosen pride"
        </blockquote>
        <ul>
          <li><strong><em>$1.3T market cap</em></strong></li>
          <li><em>3.2B daily users</em></li>
          <li><strong>Metaverse</strong> vision</li>
        </ul>
      </>
    )
  },
  {
    name: 'Microsoft',
    avatar: '💙',
    content: (
      <>
        <h3><strong>Enterprise AI</strong></h3>
        <ol>
          <li><em>Copilot</em> - Productivity revolution</li>
          <li><strong>Azure OpenAI</strong> - Cloud services</li>
          <li><em>Office Integration</em> - Seamless AI</li>
        </ol>
        <blockquote>
          "Copilot flies at your command,<br/>
          Azure clouds at our command"
        </blockquote>
        <ul>
          <li><strong><em>$13B OpenAI investment</em></strong></li>
          <li><em>$3T market cap</em></li>
          <li><strong>Enterprise focus</strong></li>
        </ul>
      </>
    )
  },
  {
    name: 'Amazon',
    avatar: '☁️',
    content: (
      <>
        <h3><strong>Cloud AI Infrastructure</strong></h3>
        <ol>
          <li><em>Bedrock</em> - Foundation models</li>
          <li><strong>Alexa</strong> - Voice assistant pioneer</li>
          <li><em>AWS Dominance</em> - Cloud computing</li>
        </ol>
        <blockquote>
          "Alexa listens, Claude creates,<br/>
          Bedrock where innovation waits"
        </blockquote>
        <ul>
          <li><strong><em>$1.7T market cap</em></strong></li>
          <li><em>32% cloud market share</em></li>
          <li><strong>Infrastructure leader</strong></li>
        </ul>
      </>
    )
  },
  {
    name: 'Cohere',
    avatar: '🌟',
    content: (
      <>
        <h3><strong>Enterprise NLP</strong></h3>
        <ol>
          <li><em>Command Models</em> - Business focused</li>
          <li><strong>Retrieval Augmentation</strong> - RAG pioneer</li>
          <li><em>Multilingual</em> - Global reach</li>
        </ol>
        <blockquote>
          "Enterprise minds we help to think,<br/>
          Natural language is our link"
        </blockquote>
        <ul>
          <li>Founded by <strong><em>Google Brain</em></strong> alumni</li>
          <li><em>$2.2B valuation</em></li>
          <li><strong>B2B specialization</strong></li>
        </ul>
      </>
    )
  }
]

const ScrollSnapSection = ({ onSectionChange }) => {
  const mainRef = useRef(null)
  const observerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const main = mainRef.current
    if (!main) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index)
            onSectionChange(index)
          }
        })
      },
      {
        root: main,
        threshold: 0.5
      }
    )

    const sections = main.querySelectorAll('section')
    sections.forEach((section) => {
      observerRef.current.observe(section)
    })

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [onSectionChange])

  return (
    <div className="relative w-screen">
      <motion.main 
        ref={mainRef}
        className="fixed inset-0 z-10 overflow-y-auto bg-white/10"
        style={{
          height: '100vh',
          scrollSnapType: 'y mandatory'
        }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
          pointerEvents: isVisible ? 'auto' : 'none'
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {aiCompanies.map((company, index) => (
          <section
            key={company.name}
            data-index={index}
            className="h-screen flex flex-col justify-center items-center px-8 py-12"
            style={{
              scrollSnapAlign: 'center'
            }}
          >
            <div className="w-80 max-w-80 flex flex-col items-start">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl" role="img" aria-label={company.name}>
                  {company.avatar}
                </span>
                <h2 className="text-2xl font-instrument font-bold text-black m-0">
                  {company.name}
                </h2>
              </div>
              
              <div className="font-instrument text-black leading-relaxed text-left prose max-w-none prose-li:marker:text-blue-600 [&_blockquote]:!border-l-blue-600 [&_blockquote]:!pl-4 [&_blockquote]:!ml-1">
                {company.content}
              </div>
              
              {isVisible && (
                <motion.button
                  onClick={() => setIsVisible(false)}
                  className="h-9 w-24 p-4 font-instrument border-2 border-blue-400 text-blue-400 bg-transparent hover:bg-blue-400/10 transition-colors duration-200"
                  style={{ borderRadius: '0px' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Show Water
                </motion.button>
              )}
            </div>
          </section>
        ))}
      </motion.main>
      
      {!isVisible && (
        <motion.button
          onClick={() => setIsVisible(true)}
          className="fixed bottom-6 left-1/2 z-20 h-9 w-24 font-instrument border-2 border-blue-400 text-blue-400 bg-transparent hover:bg-blue-400/10 transition-colors duration-200"
          style={{ borderRadius: '0px' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          Show Text
        </motion.button>
      )}
    </div>
  )
}

export default ScrollSnapSection