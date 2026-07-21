import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowRight, Brain, ChevronDown, ChevronRight, Flower2, Heart, Leaf, ShieldCheck, Sparkles, TreePine, Droplets, PawPrint, Bone, ScanLine, Microscope, HandHeart, Shield, FlaskConical, Sparkles as SparklesIcon, BadgeCheck } from 'lucide-react'
import { SectionReveal } from './SectionReveal'
import heroGanesha from '../assets/hero.png'
import humanBenefit from '../assets/enhumanos.avif'
import petBenefit from '../assets/enanimales.jpg'
import aceiteProduct from '../assets/aceite.png'
import tinturaProduct from '../assets/Tintura.png'

const benefits = [
  { icon: Heart, title: 'Alivio del dolor', text: 'Puede ayudar a aliviar molestias y favorecer la sensación de calma.', note: 'Potencial tradicional' },
  { icon: ShieldCheck, title: 'Acción antiinflamatoria', text: 'Se utiliza tradicionalmente para apoyar la recuperación y la comodidad.', note: 'Uso responsable' },
  { icon: Sparkles, title: 'Relajación', text: 'Puede contribuir a una sensación de relajación y equilibrio emocional.', note: 'Experiencia personal' },
  { icon: TreePine, title: 'Mejor descanso', text: 'Se asocia con una mejor calidad de sueño en personas sensibles.', note: 'Bienestar nocturno' },
  { icon: Flower2, title: 'Bienestar integral', text: 'Forma parte de prácticas holísticas orientadas a la calma y la armonía.', note: 'Enfoque integral' },
  { icon: Leaf, title: 'Apoyo inmune', text: 'Puede contribuir al equilibrio general del organismo en contextos adecuados.', note: 'Cuidado diario' },
  { icon: Droplets, title: 'Reducción del estrés', text: 'Se utiliza para favorecer la tranquilidad y reducir la sobrecarga emocional.', note: 'Equilibrio' },
  { icon: BadgeCheck, title: 'Mayor calidad de vida', text: 'Su uso puede ser parte de un estilo de vida más sereno y consciente.', note: 'Bienestar' },
]

const humanBenefits = [
  { icon: Bone, title: 'Dolor muscular' },
  { icon: Heart, title: 'Dolor articular' },
  { icon: Sparkles, title: 'Estrés' },
  { icon: Brain, title: 'Ansiedad' },
  { icon: Moon, title: 'Descanso' },
  { icon: Shield, title: 'Inflamación' },
  { icon: HandHeart, title: 'Bienestar emocional' },
  { icon: FlaskConical, title: 'Recuperación física' },
]

const petBenefits = [
  { icon: PawPrint, title: 'Bienestar' },
  { icon: SparklesIcon, title: 'Equilibrio y calma' },
  { icon: Heart, title: 'Calidad de vida' },
  { icon: Leaf, title: 'Sistema inmune' },
  { icon: ShieldCheck, title: 'Armonia natural' },
]

const products = [
  {
    name: 'Aceite de Cannabis Medicinal',
    description: 'Extracto artesanal con enfoque de bienestar integral y control de calidad riguroso.',
    concentration: '10 mg/ml',
    presentation: 'Frasco de 30 ml',
    image: aceiteProduct,
  },
  {
    name: 'Tintura Madre',
    description: 'Tintura suave y equilibrada para el acompañamiento diario con una experiencia natural y premium.',
    concentration: '8 mg/ml',
    presentation: 'Frasco de 30 ml',
    image: tinturaProduct,
  },
]

const faqs = [
  { q: '¿Qué es el CBD?', a: 'El CBD es uno de los compuestos presentes en la planta y se utiliza en contextos de bienestar y relajación, siempre con información prudente y responsable.' },
  { q: '¿Produce efectos psicoactivos?', a: 'No produce los mismos efectos psicoactivos asociados al THC en niveles significativos, y su uso debe abordarse con cautela.' },
  { q: '¿Cómo se utiliza?', a: 'La dosificación depende del contexto y del usuario. Se recomienda consultar con un profesional de salud o veterinario según corresponda.' },
  { q: '¿Es natural?', a: 'Sí, trabajamos con procesos artesanales y extractos naturales, siempre con control de calidad y transparencia.' },
  { q: '¿Cómo se conserva?', a: 'Se recomienda conservarlo en un lugar fresco, seco y protegido de la luz directa para preservar sus características.' },
  { q: '¿Puedo usarlo en mascotas?', a: 'El uso en mascotas debe ser evaluado con supervisión veterinaria y de forma responsable.' },
]

function Moon(props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" {...props}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
}

export function Page() {
  const [activeFaq, setActiveFaq] = useState(0)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#1E1E1E]">
      <section
        id="home"
        className="relative overflow-hidden bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.05) 45%), url(${heroGanesha})`,
          backgroundSize: 'cover',
          backgroundPosition: '80% center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-[8%] top-[16%] text-[#708D57]/35 opacity-40"><Leaf size={120} /></motion.div>
          <motion.div animate={{ y: [0, 18, 0], x: [0, 10, 0] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[10%] top-[22%] text-[#B89C5A]/35 opacity-40"><Flower2 size={110} /></motion.div>
          <motion.div animate={{ y: [0, -20, 0], x: [0, -12, 0] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-[12%] left-[18%] text-[#365B3D]/20 opacity-40"><Sparkles size={90} /></motion.div>
        </div>

        <div className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <SectionReveal className="relative z-10 max-w-2xl lg:col-span-1 lg:mx-0 lg:-ml-20 text-center sm:text-left">
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white shadow-sm backdrop-blur-sm sm:justify-start">
              <Leaf size={16} /> Preparado con respeto por la naturaleza
            </motion.div>
            <h1 className="font-[Cormorant_Garamond] text-4xl leading-[1.08] text-white font-semibold sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ textShadow: '0 18px 60px rgba(0,0,0,0.45), 0 0 28px rgba(0,0,0,0.22)' }}
            >
              El bienestar que nace de la naturaleza
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white font-medium sm:text-lg sm:leading-8"
              style={{ textShadow: '0 0 30px rgba(0, 0, 0, 0.22)' }}
            >
              Aceite de Cannabis Medicinal elaborado artesanalmente para favorecer el bienestar físico y emocional de personas y animales.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-start">
              <motion.a whileHover={{ y: -3, scale: 1.02 }} href="#benefits" className="w-full rounded-full bg-[#365B3D] px-6 py-3 text-center font-medium text-[#FFFDF8] shadow-lg shadow-[#365B3D]/20 sm:w-auto">Conocer beneficios</motion.a>
              <motion.a whileHover={{ y: -3, scale: 1.02 }} href="https://wa.me/5493413938650?text=Hola%20GANESHA,%20quiero%20consultar%20sobre%20sus%20productos" target="_blank" rel="noreferrer" className="w-full rounded-full bg-[#27412E] px-6 py-3 text-center font-medium text-[#FFFDF8] shadow-lg shadow-[#27412E]/20 sm:w-auto">Contactanos</motion.a>
            </div>
          </SectionReveal>
          <div className="hidden lg:block" />
        </div>
      </section>

      {/* <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionReveal className="grid items-center gap-12 rounded-[2rem] border border-[#365B3D]/10 bg-[#FFFDF8] p-8 shadow-[0_20px_60px_rgba(30,30,30,0.06)] lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Sobre GANESHA</p>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Una herencia de cuidado, naturaleza y precisión</h2>
            <p className="mt-6 text-lg leading-8 text-[#1E1E1E]/75">GANESHA nace de la intención de ofrecer un producto de calidad artesanal, elaborado con extractos naturales y un profundo respeto por la naturaleza. Cada etapa del proceso se desarrolla con responsabilidad, control y dedicación para generar confianza desde la primera mirada.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Elaboración artesanal', 'Procesos cuidadosamente guiados por expertos y una mirada artesanal'],
              ['Extractos naturales', 'Selección de materias primas con enfoque en la pureza y la integridad'],
              ['Producción responsable', 'Respeto por el entorno y compromiso con una producción consciente'],
              ['Calidad y confianza', 'Control riguroso y una propuesta orientada al bienestar'],
            ].map(([title, text]) => (
              <motion.div whileHover={{ y: -4, scale: 1.01 }} key={title} className="rounded-[1.4rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-6 shadow-sm">
                <h3 className="font-[Cormorant_Garamond] text-2xl text-[#365B3D]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#1E1E1E]/70">{text}</p>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section> */}

      <section id="benefits" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Beneficios potenciales</p>
          <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Beneficios tradicionales y de bienestar</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-[#1E1E1E]/70">Presentamos estos beneficios como potenciales o tradicionales, y no como garantías de curación. El uso debe ser supervisado por un profesional de la salud cuando corresponda.</p>
        </SectionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item, index) => {
            const Icon = item.icon
            return (
              <SectionReveal key={item.title} delay={index * 0.06} className="h-full">
                <motion.div whileHover={{ y: -6, scale: 1.01 }} className="flex h-full flex-col rounded-[1.6rem] border border-[#365B3D]/10 bg-[#FFFDF8] p-7 shadow-[0_16px_40px_rgba(30,30,30,0.05)]">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F4EC] text-[#365B3D]">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] text-2xl text-[#1E1E1E]">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#1E1E1E]/70">{item.text}</p>
                  <span className="mt-4 text-sm font-medium text-[#708D57]">{item.note}</span>
                </motion.div>
              </SectionReveal>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="rounded-[2rem] border border-[#365B3D]/10 bg-[linear-gradient(135deg,_#365B3D_0%,_#708D57_100%)] p-8 text-[#FFFDF8] shadow-[0_20px_60px_rgba(54,91,61,0.2)] lg:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#F7F4EC]/80">¿Cómo actúa el CBD?</p>
              <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl">Un sistema biológico de equilibrio</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#F7F4EC]/85">El CBD actúa modulando el sistema endocannabinoide del cuerpo, una red que regula el dolor, el estado de ánimo y el sueño. A diferencia de otros componentes del cannabis, no produce efectos psicoactivos. En su lugar, interactúa de forma indirecta, alterando otros receptores, como los de serotonina (para la ansiedad) y adenosina (para el sueño)</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ['Sistema Endocannabinoide', <Brain key="1" size={20} />],
                //   ['Receptores CB1', <ScanLine key="2" size={20} />],
                //   ['CB2', <Microscope key="3" size={20} />],
                  ['Inflamación', <ShieldCheck key="4" size={20} />],
                  ['Dolor', <Heart key="5" size={20} />],
                  ['Sueño', <Moon key="6" size={20} />],
                  ['Estrés', <Leaf key="7" size={20} />],
                  ['Recuperación', <SparklesIcon key="8" size={20} />],
                ].map(([title, icon], index) => (
                  <motion.div key={title} whileHover={{ y: -4, scale: 1.01 }} className="flex flex-row flex-wrap items-center gap-4 rounded-[1.2rem] border border-white/15 bg-white/10 p-4 backdrop-blur">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">{icon}</div>
                    <p className="font-medium text-lg">{title}</p>
                  </motion.div>
                ))}
              </div>
              {/* <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Analgésico leve',
                  'Modula la ansiedad',
                  'No psicoactivo',
                  'Perfil de seguridad amplio',
                ].map((label) => (
                  <div key={label} className="rounded-2xl bg-[#F7F4EC] px-4 py-3 text-sm font-medium text-[#365B3D] shadow-sm">{label}</div>
                ))}
              </div> */}
            </div>
            <div className="rounded-[2rem] border border-[#FFF5E8]/20 bg-[#FFFDF8] p-8 shadow-sm text-[#1E1E1E]">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">THC y CBD</p>
              <h3 className="mt-4 font-[Cormorant_Garamond] text-3xl text-[#1E1E1E]">THC Y CBD NO ACTÚAN IGUAL. Y ESO IMPORTA.</h3>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-[#1E1E1E]/75">
                <li><span className="font-semibold">THC en dosis bajas:</span> Facilita la extinción del miedo y mejora el sueño.</li>
                <li><span className="font-semibold">THC en dosis altas:</span> Puede tener el efecto contrario.</li>
                <li><span className="font-semibold">CBD:</span> Propiedades ansiolíticas documentadas, modula la consolidación de memorias aversivas y tiene un perfil de seguridad más amplio.</li>
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Facilita la extinción del miedo',
                  'Mejora el sueño en dosis bajas',
                  'Contrario en dosis altas',
                  'Complementa el perfil de CBD',
                ].map((label) => (
                  <div key={label} className="rounded-2xl bg-[#F7F4EC] px-4 py-3 text-sm font-medium text-[#365B3D] shadow-sm">{label}</div>
                ))}
              </div>
              <div className="mt-6 rounded-[0.95rem] bg-[#FFFDF8] p-4 text-sm font-semibold text-[#1E1E1E]">
                La combinación de ambos, ajustada a cada paciente, es la aproximación más utilizada.
              </div>
              <div className="mt-4 rounded-[0.95rem] bg-[#E9F0E6] p-4 text-sm font-semibold text-[#365B3D]">
                LA TITULACIÓN MÉDICA NO ES OPCIONAL.
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Beneficios a la salud </p>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Bienestar con enfoque </h2>
            <p className="mt-6 text-lg leading-8 text-[#1E1E1E]/75">El aceite de cannabis, rico en compuestos como el CBD (no psicoactivo) y el THC, ayuda principalmente a aliviar dolores crónicos, reducir la inflamación, controlar la ansiedad y disminuir convulsiones severas. Además, se utiliza para tratar náuseas y mejorar el apetito en pacientes con tratamientos oncológicos.</p>
            <div className="mt-6 overflow-hidden rounded-[1.2rem] bg-[#F7F4EC] shadow-sm">
              <img src={humanBenefit} alt="Beneficios humanos" className="w-full h-48 object-cover" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {humanBenefits.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div key={item.title} whileHover={{ y: -5, scale: 1.01 }} className="flex flex-row flex-wrap items-center gap-4 rounded-[1.4rem] border border-[#365B3D]/10 bg-[#FFFDF8] p-6 shadow-sm">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#F7F4EC] text-[#365B3D]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] text-2xl text-[#1E1E1E]">{item.title}</h3>
                </motion.div>
              )
            })}
          </div>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="overflow-hidden rounded-[2rem] border border-[#365B3D]/10 bg-[#FFFDF8] shadow-[0_20px_60px_rgba(30,30,30,0.06)] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Beneficios para mascotas</p>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Cuidado consciente para sus compañeros</h2>
            <p className="mt-6 text-lg leading-8 text-[#1E1E1E]/75">El bienestar de mascotas también puede acompañarse con una mirada responsable, tranquila y respetuosa. El uso debe ser supervisado por un veterinario.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {petBenefits.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex flex-row flex-wrap items-center gap-4 rounded-[1.2rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#FFFDF8] text-[#365B3D]">
                      <Icon size={18} />
                    </div>
                    <p className="font-medium text-[#1E1E1E]">{item.title}</p>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="relative min-h-[380px] p-0 lg:p-0">
            <img src={petBenefit} alt="Beneficios para mascotas" className="h-full w-full rounded-[1.5rem] object-cover" />
          </div>
        </SectionReveal>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="flex flex-col items-center gap-6 text-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Productos</p>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Catálogo premium</h2>
          </div>
          <p className="max-w-3xl text-lg leading-8 text-[#1E1E1E]/70">Cada producto está pensado para ofrecer una experiencia cuidada, moderna y honesta, con una presentación elegante y responsable.</p>
        </SectionReveal>

        <div className="mt-12 grid gap-8 justify-center md:grid-cols-2">
          {products.map((product) => (
            <motion.div key={product.name} whileHover={{ y: -6, scale: 1.01 }} className="mx-auto w-full max-w-[32rem] overflow-hidden rounded-[2rem] border border-[#365B3D]/10 bg-[#FFFDF8] shadow-[0_20px_60px_rgba(30,30,30,0.06)]">
              <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
              <div className="p-7">
                <h3 className="font-[Cormorant_Garamond] text-3xl text-[#1E1E1E]">{product.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[#1E1E1E]/70">{product.description}</p>
                <div className="mt-6 space-y-2 text-sm text-[#365B3D]">
                  <p><span className="font-semibold text-[#1E1E1E]">Concentración:</span> {product.concentration}</p>
                  <p><span className="font-semibold text-[#1E1E1E]">Presentación:</span> {product.presentation}</p>
                </div>
                <a href={`https://wa.me/5493413938650?text=${encodeURIComponent(`Hola GANESHA, quiero consultar sobre el producto ${product.name}`)}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-medium text-[#365B3D]">Consultar <ArrowRight size={16} /></a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="rounded-[2rem] border border-[#365B3D]/10 bg-[#FFFDF8] p-8 shadow-[0_20px_60px_rgba(30,30,30,0.06)] lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">¿Por qué elegir GANESHA?</p>
          <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Elección consciente, delicada y confiable</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              ['Producto artesanal', Flower2],
              ['Ingredientes naturales', Leaf],
              ['Calidad', ShieldCheck],
              ['Atención personalizada', HandHeart],
              ['Producción responsable', TreePine],
              ['Compromiso con el bienestar', Heart],
            ].map(([title, Icon]) => (
              <motion.div key={title} whileHover={{ y: -5 }} className="rounded-[1.4rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-8 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#365B3D] text-[#FFFDF8]">
                  <Icon size={28} />
                </div>
                <h3 className="font-[Cormorant_Garamond] text-2xl text-[#1E1E1E]">{title}</h3>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section> */}

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionReveal className="rounded-[2rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-8 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Preguntas frecuentes</p>
          <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Respuestas claras y cuidadosas</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => (
              <motion.div key={faq.q} whileHover={{ y: -2 }} className="overflow-hidden rounded-[1.2rem] border border-[#365B3D]/10 bg-[#FFFDF8] shadow-sm">
                <button className="flex w-full items-center justify-between px-6 py-5 text-left" onClick={() => setActiveFaq(index === activeFaq ? -1 : index)}>
                  <span className="font-medium text-[#1E1E1E]">{faq.q}</span>
                  <ChevronRight className={`transition ${index === activeFaq ? 'rotate-90' : ''}`} />
                </button>
                {index === activeFaq && <p className="px-6 pb-6 text-sm leading-7 text-[#1E1E1E]/70">{faq.a}</p>}
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionReveal className="grid gap-10 rounded-[2rem] border border-[#365B3D]/10 bg-[#FFFDF8] p-8 shadow-[0_20px_60px_rgba(30,30,30,0.06)] lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Contacto</p>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl text-[#1E1E1E] sm:text-5xl">Hablemos de bienestar, calidad y confianza</h2>
            <p className="mt-6 text-lg leading-8 text-[#1E1E1E]/75">Estamos disponibles para consultas sobre productos, procesos y acompañamiento responsable.</p>
            <div className="mt-8 space-y-3 text-sm text-[#1E1E1E]/80">
              <p><span className="font-semibold text-[#365B3D]">WhatsApp:</span> +54 9 3413 93-8650</p>
              <p><span className="font-semibold text-[#365B3D]">Instagram:</span> @ganesha.medicinal</p>
              <p><span className="font-semibold text-[#365B3D]">Ubicación:</span> Funes, Santa Fe, Argentina</p>
            </div>
          </div>
          <form className="space-y-4 rounded-[1.6rem] border border-[#365B3D]/10 bg-[#F7F4EC] p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="rounded-full border border-[#365B3D]/15 bg-[#FFFDF8] px-4 py-3 outline-none" placeholder="Nombre" />
              <input className="rounded-full border border-[#365B3D]/15 bg-[#FFFDF8] px-4 py-3 outline-none" placeholder="Email" />
            </div>
            <input className="w-full rounded-full border border-[#365B3D]/15 bg-[#FFFDF8] px-4 py-3 outline-none" placeholder="Teléfono" />
            <textarea rows="5" className="w-full rounded-[1.2rem] border border-[#365B3D]/15 bg-[#FFFDF8] px-4 py-3 outline-none" placeholder="Mensaje" />
            <motion.button whileHover={{ y: -2, scale: 1.01 }} type="button" className="rounded-full bg-[#365B3D] px-6 py-3 font-medium text-[#FFFDF8]">Enviar</motion.button>
          </form>
        </SectionReveal>
      </section>

      <footer className="border-t border-[#365B3D]/10 bg-[#F7F4EC] py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
          <div>
            <p className="font-[Cormorant_Garamond] text-3xl text-[#365B3D]">GANESHA</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#1E1E1E]/75">La naturaleza tiene todo lo que necesitamos para sanar, regenerar y florecer.</p>
          </div>
          <div>
            <p className="font-semibold text-[#365B3D]">Mapa del sitio</p>
            <ul className="mt-4 space-y-2 text-sm text-[#1E1E1E]/75">
              <li><a href="#home" className="transition hover:text-[#365B3D]">Inicio</a></li>
              <li><a href="#about" className="transition hover:text-[#365B3D]">Nosotros</a></li>
              <li><a href="#benefits" className="transition hover:text-[#365B3D]">Beneficios</a></li>
              <li><a href="#contact" className="transition hover:text-[#365B3D]">Contacto</a></li>
            </ul>
          </div>
          <div className="max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#708D57]">Nota importante</p>
            <p className="mt-3 text-sm leading-7 text-[#1E1E1E]/70">La información de este sitio es únicamente educativa y no reemplaza el diagnóstico, tratamiento o consejo de un profesional de la salud. Antes de utilizar productos derivados del cannabis, consultá con un médico o veterinario según corresponda.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
