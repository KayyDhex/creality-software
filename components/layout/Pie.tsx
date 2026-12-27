import s from '@/components/inicio/inicio.module.css'

export default function Pie({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <footer className={oscuro ? s.pieOscuro : s.fin}>
      <div className={s.pie}>
        {/* eslint-disable-next-line @next/next/no-img-element -- un SVG no gana nada con next/image */}
        <img src={oscuro ? '/logos/Logo blanco.svg' : '/logos/Logo general.svg'} alt="CReality Software" width={140} height={44} />
        <a href="https://www.instagram.com/creality.sof/" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://www.linkedin.com/company/creality-software/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span>Facatativá, Colombia</span>
      </div>
    </footer>
  )
}
