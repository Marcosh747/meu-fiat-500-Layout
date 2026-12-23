import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths = {
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z M9 21v-8h6v8',
  calendar: 'M8 3v4m8-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01',
  plus: 'M12 5v14M5 12h14', money: 'M12 2v20m5-16H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6',
  book: 'M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2zm0 0v15',
  bell: 'M18 8a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8m-8 12a2 2 0 0 0 4 0',
  bellSolid: 'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6v-5a6 6 0 0 0-4.5-5.81V4a1.5 1.5 0 1 0-3 0v1.19A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2Z',
  cloud: 'M7 19h11a4 4 0 0 0 0-8h-1a6 6 0 1 0-10 8z',
  moon: 'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2 M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z',
  settings: 'M19.43 12.98c.04-.32.07-.65.07-.98s-.03-.66-.08-.98l2.12-1.66-2-3.46-2.49 1a7.32 7.32 0 0 0-1.69-.98L15 3h-6l-.36 2.92a7.32 7.32 0 0 0-1.69.98l-2.49-1-2 3.46 2.12 1.66a6.37 6.37 0 0 0 0 1.96l-2.12 1.66 2 3.46 2.49-1c.52.4 1.09.73 1.69.98L9 21h6l.36-2.92c.6-.25 1.17-.58 1.69-.98l2.49 1 2-3.46-2.11-1.66ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z',
  arrow: 'm6 18 12-12M9 6h9v9', chevron: 'm9 6 6 6-6 6', check: 'm5 12 4 4L19 6',
  gauge: 'M4 17a9 9 0 1 1 16 0m-8-3 4-5', fuel: 'M4 21V4h9v17M2 21h13M6 7h5v5H6zm7 8h2a2 2 0 0 1 2 2v1a2 2 0 0 0 4 0V9l-4-4',
  temp: 'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z', alert: 'M10.3 4.6 2.7 18a1.5 1.5 0 0 0 1.3 2h16a1.5 1.5 0 0 0 1.3-2L13.7 4.6a2 2 0 0 0-3.4 0zM12 9v4m0 3h.01',
  tool: 'M21 4l-5 5-3-3 5-5a6 6 0 0 0-8 7L3 15a3 3 0 0 0 4 4l7-7a6 6 0 0 0 7-8z',
  sparkle: 'M9 2l2 5 5 2-5 2-2 5-2-5-5-2 5-2z m9 10 1.4 3.6L23 17l-3.6 1.4L18 22l-1.4-3.6L13 17l3.6-1.4z',
  list: 'm2 6 2 2 4-4m-6 9 2 2 4-4m-6 9 2 2 4-4m3-12h11m-11 7h11m-11 7h11',
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  box: 'm12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10m-4-17 9 5',
  close: 'm6 6 12 12M6 18 18 6', oil: 'M12 2C9 7 5 10 5 15a7 7 0 0 0 14 0c0-5-4-8-7-13z',
  car: 'm4 12 2-6h12l2 6m-17 0h18v7H3zm2 7v2m14-2v2M7 15h2m6 0h2',
}
type IconName = keyof typeof paths
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const solid = name === 'bellSolid' || name === 'settings'
  return <svg aria-hidden="true" width={size} height={size} className="shrink-0" viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path fillRule={solid ? 'evenodd' : undefined} d={paths[name]} /></svg>
}

const num = (n: number) => new Intl.NumberFormat('pt-BR').format(n)
const brl = (n: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n)
const dateOffset = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const formatDate = (date: string) => date.split('-').reverse().join('/')
const kinds = ['Serviço', 'Peça', 'Abastecimento', 'Despesa', 'Documento', 'Garantia', 'Oficina', 'Posto', 'Lembrete'] as const
type Kind = typeof kinds[number]
type Entry = { id: string; kind: Kind; name: string; cost: number; date: string; odo?: number; liters?: number; note?: string }
const startEntries: Entry[] = [
  { id: '1', kind: 'Abastecimento', name: 'Gasolina aditivada', cost: 246.94, date: dateOffset(-3), odo: 54230, liters: 38 },
  { id: '2', kind: 'Serviço', name: 'Troca de óleo e filtros', cost: 350, date: dateOffset(-12), odo: 53000 },
  { id: '3', kind: 'Abastecimento', name: 'Gasolina comum', cost: 220, date: dateOffset(-20), odo: 53770, liters: 35 },
  { id: '4', kind: 'Peça', name: 'Pastilhas e discos de freio', cost: 530, date: dateOffset(-30) },
  { id: '5', kind: 'Despesa', name: 'Seguro anual', cost: 2350, date: dateOffset(-57) },
  { id: '6', kind: 'Documento', name: 'IPVA e licenciamento', cost: 920, date: dateOffset(-69) },
]
const reviews = [
  { km: 30000, title: 'Revisão Fiat 30.000 KM', items: ['Troca de Óleo + Filtro', 'Filtro de Ar e Cabine', 'Verificação de Freios'] },
  { km: 45000, title: 'Revisão de 45.000 KM', items: ['Troca de Óleo + Filtro', 'Verificação da Suspensão', 'Inspeção dos Pneus'] },
  { km: 60000, title: 'Revisão Fiat 60.000 KM', items: ['Substituição da Correia Dentada e Correia dos Auxiliares', 'Troca do Jogo de Velas de Ignição', 'Troca de Óleo + Filtro de Ar e Cabine', 'Verificação do Sistema de Arrefecimento', 'Troca do Fluido de Freio'] },
  { km: 90000, title: 'Revisão Fiat 90.000 KM', items: ['Troca da Correia Dentada', 'Substituição das Pastilhas de Freio', 'Troca do Filtro de Combustível', 'Revisão do Sistema de Arrefecimento'] },
]
const overdueItems = [
  ['Manutenção do Reservatório de Partida a Frio (Flex)', 'Lubrificação & Óleo', 50000], ['Troca do Filtro de Ar', 'Filtros', 45000],
  ['Inspeção da Correia de Acessórios', 'Motor', 45000], ['Verificação das Velas', 'Ignição', 45000],
  ['Inspeção da Suspensão', 'Suspensão', 40000], ['Rodízio e Balanceamento', 'Pneus', 40000],
  ['Verificação do Fluido de Freio', 'Freios', 30000], ['Troca do Filtro de Cabine', 'Filtros', 30000],
  ['Inspeção do Escapamento', 'Motor', 20000], ['Substituição das Pastilhas de Freio', 'Freios', 6400],
  ['Verificação da Bateria e do Alternador', 'Elétrica', 5300],
] as const
const reminders = [
  { icon: 'gauge', title: 'Pressão dos Pneus', detail: 'Média: 32 D / 29 T psi • Estepe: 40 psi', status: 'OK' },
  { icon: 'fuel', title: 'Partida a Frio (Flex)', detail: 'Gasolina Podium / V-Power', status: 'Trocar a cada 3m' },
  { icon: 'temp', title: 'Arrefecimento Paraflu', detail: '50% CoolantUP Vermelho', status: 'Nível Normal' },
] as const
const manual = {
  'Fusíveis': [
    ['F01', 'Alimentação da central elétrica', 'Caixa do compartimento do motor'],
    ['F12', 'Farol baixo direito', 'Caixa do painel • confirme o diagrama da versão'],
    ['F13', 'Farol baixo esquerdo', 'Caixa do painel • confirme o diagrama da versão'],
  ],
  'Luzes-Espia': [
    ['ÓLEO', 'Pressão do óleo do motor', 'Se permanecer acesa com o motor ligado, pare em local seguro e consulte o manual oficial.'],
    ['ABS', 'Sistema antibloqueio', 'Indica uma anomalia no ABS. Procure assistência.'],
    ['BATT', 'Sistema de carga', 'Pode indicar falha na carga da bateria. Procure assistência.'],
  ],
  'Fluidos': [
    ['MOTOR', 'Óleo do motor', 'Confirme viscosidade e especificação no manual da sua versão.'],
    ['FREIO', 'Fluido de freio', 'Verifique a especificação no reservatório e no manual.'],
    ['RAD', 'Líquido de arrefecimento', 'Confira o nível com o motor frio e use o fluido prescrito.'],
  ],
  'Pneus': [
    ['D / T', 'Pressão a frio', 'Confira a pressão para a medida e carga na etiqueta do veículo.'],
    ['ESTEPE', 'Pneu reserva', 'Confira periodicamente o estado e a pressão indicada para o estepe.'],
  ],
}
const catalog = [
  { name: 'Filtro de óleo do motor', category: 'Filtros', code: 'Consulte pelo chassi', equivalent: 'Mopar / Mann-Filter', price: 59.9, life: 'Conforme revisão' },
  { name: 'Filtro de ar do motor', category: 'Filtros', code: 'Consulte pelo chassi', equivalent: 'Mopar / Mahle', price: 74.9, life: 'Conforme revisão' },
  { name: 'Pastilhas de freio dianteiras', category: 'Freios', code: 'Consulte pelo chassi', equivalent: 'Mopar / Bosch', price: 189.9, life: 'Conforme desgaste' },
  { name: 'Jogo de velas de ignição', category: 'Ignição', code: 'Consulte pelo chassi', equivalent: 'Mopar / NGK', price: 129.9, life: 'Conforme revisão' },
]

const card = 'rounded-[26px] border border-[var(--line)] bg-[var(--card)]'
const tile = 'rounded-[18px] bg-[var(--soft)]'
const input = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--soft)] px-3 py-2 text-sm'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#df0718] px-4 py-2 text-sm font-bold text-white'
const quiet = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm font-semibold'
const muted = 'text-[var(--muted)]'
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={`text-xs leading-tight font-extrabold uppercase tracking-[.14em] ${muted}`}>{children}</p>
}
function Badge({ children, tone = 'red' }: { children: ReactNode; tone?: 'red' | 'green' | 'amber' | 'gray' }) {
  const color = { red: 'text-[var(--red)] border-red-500/30 bg-red-500/10', green: 'text-[var(--green)] border-emerald-500/30 bg-emerald-500/10', amber: 'text-[var(--amber)] border-amber-500/35 bg-amber-500/10', gray: `${muted} border-[var(--line)] bg-[var(--soft)]` }[tone]
  return <span className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-0.5 text-xs leading-tight font-bold ${color}`}>{children}</span>
}
function Progress({ value, green = false, label }: { value: number; green?: boolean; label: string }) {
  return <div role="progressbar" aria-label={label} aria-valuenow={value} className="h-2.5 overflow-hidden rounded-full bg-[var(--track)]"><div className={`h-full rounded-full ${green ? 'bg-linear-to-r from-emerald-400 to-emerald-600' : 'bg-linear-to-r from-[#ff3522] to-[#df0718]'}`} style={{ width: `${value}%` }} /></div>
}
function SectionTitle({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <div className="flex items-center gap-2"><span className="text-[var(--red)]"><Icon name={icon} size={17} /></span><Eyebrow>{children}</Eyebrow></div>
}

type Page = 'Início' | 'Plano' | 'Custos' | 'Manual' | 'Peças'
type Modal = 'odo' | 'new' | 'entry' | 'alerts' | 'settings' | 'cloud' | 'vehicle'
const baseVehicle = { title: 'Cult 1.4 8V Flex Dualogic', year: '2013/2014', color: 'Vermelho Rosso Passione', plate: 'FT-50013', photo: '', tech: 'Motor 1.4 8V Flex • Câmbio Dualogic' }
const navigation: { label: Page | '+'; icon: IconName }[] = [
  { label: 'Início', icon: 'home' }, { label: 'Plano', icon: 'calendar' }, { label: '+', icon: 'plus' }, { label: 'Custos', icon: 'money' }, { label: 'Manual', icon: 'book' },
]
const manualTabs = Object.keys(manual) as (keyof typeof manual)[]

export default function App() {
  const [page, setPage] = useState<Page>('Início')
  const [dark, setDark] = useState(false)
  const [odo, setOdo] = useState(54230)
  const [vehicle, setVehicle] = useState(baseVehicle)
  const [imageFailed, setImageFailed] = useState(false)
  const [entries, setEntries] = useState(startEntries)
  const [done, setDone] = useState<Record<number, number[]>>({ 30000: [0, 1, 2], 45000: [0, 1, 2] })
  const [resolved, setResolved] = useState<number[]>([])
  const [modal, setModal] = useState<Modal | null>(null)
  const [draft, setDraft] = useState<Entry | null>(null)
  const [query, setQuery] = useState('')
  const [partFilter, setPartFilter] = useState('Todas')
  const [tab, setTab] = useState<keyof typeof manual>('Fusíveis')
  const [period, setPeriod] = useState('90')
  const [kindFilter, setKindFilter] = useState('Todos')
  const [chart, setChart] = useState('Despesas')
  const [activeBar, setActiveBar] = useState<number | null>(null)
  const [notice, setNotice] = useState('')
  const scroll = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = dialog.current
    if (modal && el && !el.open) {
      previousFocus.current = document.activeElement as HTMLElement
      el.showModal()
    } else if (modal === 'settings' || modal === 'cloud' || modal === 'vehicle') {
      el?.querySelector<HTMLElement>('#sheet-title')?.focus()
    } else if (!modal && el?.open) {
      el.close()
      previousFocus.current?.focus()
    }
  }, [modal])
  useEffect(() => {
    if (!notice) return
    const id = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(id)
  }, [notice])
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151517' : '#f5f5f6')
  }, [dark])

  const complete = (review: typeof reviews[number]) => (done[review.km]?.length ?? 0) === review.items.length
  const next = reviews.find(r => !complete(r))
  const overdue = overdueItems.filter((item, i) => odo >= item[2] && !resolved.includes(i)).length
  const health = Math.max(0, 100 - overdue * 6)
  const total = entries.reduce((sum, entry) => sum + entry.cost, 0)
  const maintenance = entries.filter(e => e.kind === 'Serviço' || e.kind === 'Peça').reduce((s, e) => s + e.cost, 0)
  const fuel = entries.filter(e => e.kind === 'Abastecimento').reduce((s, e) => s + e.cost, 0)
  const lastOil = entries.filter(e => e.kind === 'Serviço' && e.odo != null && /óleo/i.test(e.name)).sort((a, b) => (b.odo ?? 0) - (a.odo ?? 0))[0]
  const oilRemaining = lastOil?.odo == null ? null : lastOil.odo + 10000 - odo
  const records = entries.filter(e => (period === 'all' || e.date >= dateOffset(-Number(period))) && (kindFilter === 'Todos' || e.kind === kindFilter)).sort((a, b) => b.date.localeCompare(a.date))
  const found = (value: string) => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const matches = (value: string) => found(value).includes(found(query.trim()))
  const periodTotal = records.reduce((sum, e) => sum + e.cost, 0)
  const months = Math.max(1, new Set(records.map(e => e.date.slice(0, 7))).size)
  const fuelLogs = entries.filter(e => e.kind === 'Abastecimento' && e.odo != null).sort((a, b) => (a.odo ?? 0) - (b.odo ?? 0))
  const chartRows = records.filter(e => chart === 'Abastecimentos' || chart === 'Consumo' ? e.kind === 'Abastecimento' : chart === 'Manutenção' ? e.kind === 'Serviço' || e.kind === 'Peça' : e.cost > 0).slice(0, 6).reverse().map(e => {
    const prior = fuelLogs[fuelLogs.findIndex(f => f.id === e.id) - 1]
    return { ...e, value: chart === 'Consumo' ? (prior && e.liters ? ((e.odo ?? 0) - (prior.odo ?? 0)) / e.liters : 0) : e.cost }
  })
  const categories = kinds.map(kind => ({ kind, total: records.filter(e => e.kind === kind).reduce((s, e) => s + e.cost, 0) })).filter(c => c.total > 0)

  function go(destination: Page) {
    setPage(destination)
    setQuery('')
    setModal(null)
    scroll.current?.scrollTo(0, 0)
  }
  function newEntry(kind: Kind) {
    setDraft({ id: '', kind, name: '', cost: 0, date: dateOffset(0), odo })
    setModal('entry')
  }
  function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    if (!name) return
    const item = { ...draft, name, id: draft.id || crypto.randomUUID(), cost: Number(data.get('cost')), date: String(data.get('date')), note: String(data.get('note') ?? ''), odo: data.get('odo') ? Number(data.get('odo')) : undefined, liters: data.get('liters') ? Number(data.get('liters')) : undefined }
    setEntries(current => draft.id ? current.map(e => e.id === draft.id ? item : e) : [item, ...current])
    if (item.odo != null) setOdo(current => Math.max(current, item.odo!))
    setModal(null)
    setNotice('Registro salvo nesta sessão.')
  }
  const settingsLinks: { label: string; detail: string; icon: IconName; action: () => void }[] = [
    { label: 'Dados do veículo', detail: 'Modelo, placa, foto e dados técnicos', icon: 'car', action: () => setModal('vehicle') },
    { label: 'Calendário de revisões', detail: 'Abrir o plano de manutenção', icon: 'calendar', action: () => go('Plano') },
    { label: 'Armazenamento da sessão', detail: 'Ver onde os registros são mantidos', icon: 'cloud', action: () => setModal('cloud') },
  ]
  const headerAction = 'relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[var(--soft)]'

  return (
    <div className={`relative mx-auto flex h-dvh w-full max-w-[460px] flex-col bg-[var(--bg)] font-sans text-[var(--ink)] shadow-[0_0_80px_#0005] ${dark ? '[color-scheme:dark] [--bg:#151517] [--card:#1f2023] [--soft:#28292d] [--track:#35363a] [--line:#3a3b40] [--ink:#f7f7fa] [--muted:#b8bac6] [--red:#ff6975] [--green:#54dfaa] [--amber:#ffbf61] [--blue:#6ac9ff]' : '[color-scheme:light] [--bg:#f5f5f6] [--card:#fff] [--soft:#f3f3f4] [--track:#ececee] [--line:#dedee2] [--ink:#111217] [--muted:#575a69] [--red:#c70016] [--green:#007b57] [--amber:#925500] [--blue:#006d9f]'}`}>
      <header className="z-10 shrink-0 border-b border-[var(--line)] bg-[var(--bg)] px-4 pt-[max(12px,env(safe-area-inset-top))] pb-3 sm:px-5">
        <div className="flex items-center gap-2 py-1.5 min-[360px]:gap-3">
          <span aria-hidden="true" className="grid size-[clamp(52px,15.5vw,70px)] shrink-0 place-items-center rounded-full bg-[#ee0000] pr-0.5 text-[25px] leading-none font-extrabold tracking-[-.055em] text-white italic shadow-[0_4px_14px_#0003]">500</span>
          <h1 className="text-[clamp(26px,7.8vw,34px)] leading-[1.02] font-extrabold tracking-[-.04em]">
            Meu <span className={`mt-1 block ${dark ? 'text-[var(--red)]' : 'text-[#e60000]'}`}>Fiat 500</span>
          </h1>
          <div className="ml-auto flex shrink-0 items-center min-[360px]:gap-1">
            <button type="button" aria-label={overdue ? `Notificações: ${overdue} lembretes vencidos` : 'Notificações'} aria-haspopup="dialog" onClick={() => setModal('alerts')} className={headerAction}>
              <Icon name="bellSolid" size={25} />
              {overdue > 0 && <span aria-hidden="true" className="absolute top-0.5 right-0 grid min-w-5 place-items-center rounded-full border-2 border-[var(--bg)] bg-[#df0718] px-0.5 text-xs leading-4 font-bold text-white">{overdue}</span>}
            </button>
            <button type="button" aria-label="Configurações" aria-haspopup="dialog" onClick={() => setModal('settings')} className={headerAction}><Icon name="settings" size={26} /></button>
          </div>
        </div>
      </header>
      <main ref={scroll} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 pt-4 pb-10 sm:px-5">
        {page === 'Início' && <>
          <section aria-label="Meu Fiat 500" className={`${card} overflow-hidden`}>
            <div className="p-4" style={{ background: dark ? 'radial-gradient(ellipse at top right,#541f24,transparent 51%)' : 'radial-gradient(ellipse at top right,#f7c9c8,transparent 53%)' }}>
              <div className="flex items-start justify-between gap-x-2">
                <Eyebrow>Fiat 500<br />Original</Eyebrow>
                <div className="flex min-w-0 flex-wrap items-start justify-end gap-x-2 gap-y-1">
                  <Badge tone="gray">{vehicle.year}</Badge>
                  <div className="text-right"><div className="leading-none font-black tracking-[-.045em]"><span className="text-[30px] tabular-nums">{num(odo)}</span> <span className={`text-xs tracking-normal ${muted}`}>KM</span></div><button className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-[var(--red)]" onClick={() => setModal('odo')}>Atualizar Odômetro <Icon name="arrow" size={13} /></button></div>
                </div>
              </div>
              <h2 className="mb-3 max-w-[230px] text-[24px] leading-[1.05] font-extrabold tracking-[-.055em]">{vehicle.title}</h2>
              {imageFailed ? <div className="grid aspect-[2/1] place-content-center justify-items-center gap-2 rounded-[17px] bg-[#212126] text-sm text-white"><Icon name="car" size={44} /> Fiat 500</div> : <img onError={() => setImageFailed(true)} className="aspect-[2/1] w-full rounded-[17px] border border-black/15 object-cover" src={vehicle.photo || '/fiat-500.png'} alt={`Fiat 500 ${vehicle.color}`} />}
              <p className="mt-3.5 text-xs font-bold tracking-[.07em] uppercase">{vehicle.plate} <span className={muted}>•</span> {vehicle.color}</p>
            </div>
            <div className="flex items-end justify-between gap-2 border-t border-[var(--line)] px-4 pt-3.5 pb-4"><div><Eyebrow>Saúde geral do veículo</Eyebrow><div className="mt-1 flex flex-wrap items-baseline gap-x-2"><strong className={`text-[34px] leading-none font-black tracking-tight ${health < 50 ? 'text-[var(--red)]' : health < 80 ? 'text-[var(--amber)]' : 'text-[var(--green)]'}`}>{health}%</strong><span className={`text-sm ${muted}`}>{health < 50 ? 'Atenção Crítica' : health < 80 ? 'Requer Atenção' : 'Estado Normal'}</span></div></div><div aria-hidden="true" className="flex h-9 shrink-0 items-end gap-1">{[10, 16, 22, 29, 36].map((h, i) => <div key={h} className={`w-2 rounded-full ${i < Math.ceil(health / 20) ? 'bg-[#e0091a]' : 'bg-[var(--track)]'}`} style={{ height: h }} />)}</div></div>
          </section>
          <section className={`${card} p-4`}>
            <div className="flex items-center justify-between gap-2"><Eyebrow>Próxima revisão</Eyebrow><Badge>Plano Oficial</Badge></div>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight">{next?.title ?? 'Revisões em dia'}</h2>
            <p className={`mt-1 mb-3 text-sm ${muted}`}>{next ? odo > next.km ? `Atrasada ${num(odo - next.km)} km` : `Faltam ${num(next.km - odo)} km` : 'Todos os itens foram concluídos.'}</p>
            <Progress label="Quilometragem até a próxima revisão" value={next ? Math.min(100, Math.max(0, Math.round((1 - (next.km - odo) / 15000) * 100))) : 100} green={!next} />
            <button onClick={() => go('Plano')} className="mt-2 flex min-h-11 w-full items-center justify-between text-sm font-bold text-[var(--red)]">Ver plano de manutenção <Icon name="chevron" size={16} /></button>
          </section>
          <section className={`${card} p-4`}><SectionTitle icon="oil">Óleo do motor</SectionTitle><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="text-lg font-extrabold">{oilRemaining == null ? 'Sem histórico' : oilRemaining >= 0 ? `${num(oilRemaining)} km restantes` : `${num(-oilRemaining)} km em atraso`}</span><Badge tone={oilRemaining == null || oilRemaining < 0 ? 'amber' : 'green'}>{oilRemaining == null ? 'Sem registro' : oilRemaining < 0 ? 'Atenção' : 'Nível de serviço normal'}</Badge></div><p className={`mt-1 text-sm ${muted}`}>{lastOil ? `Última troca: ${num(lastOil.odo ?? 0)} km` : 'Cadastre a troca para acompanhar o intervalo estimado.'}</p></section>
          <section className={`${card} p-4`}>
            <SectionTitle icon="sparkle">Lembretes inteligentes Fiat</SectionTitle>
            <div className="mt-3 space-y-2">{reminders.map((r, i) => <div key={r.title} className={`${tile} flex items-center gap-2 px-3 py-2.5`}><span className={muted}><Icon name={r.icon} size={18} /></span><div className="min-w-0 flex-1"><p className="text-sm font-bold">{r.title}</p><p className={`truncate text-sm ${muted}`}>{r.detail}</p></div><Badge tone={i === 1 ? 'amber' : 'green'}>{r.status}</Badge></div>)}</div>
            <button onClick={() => { setTab('Pneus'); go('Manual') }} className={`flex min-h-11 w-full items-center justify-center gap-1 pt-1 text-center text-sm font-semibold ${muted}`}>Ver Pressão &amp; Fusíveis no Manual <span className="text-[var(--red)]"><Icon name="chevron" size={15} /></span></button>
          </section>
          <section className={`${card} p-4`}>
            <Eyebrow>Investimento total no veículo</Eyebrow><p className="mt-1 text-[34px] leading-tight font-black tracking-[-.055em]">{brl(total)}</p>
            <div className={`mt-2 flex flex-wrap items-center gap-2 text-sm ${muted}`}><Badge tone="gray">{brl(odo ? total / odo : 0)} / KM</Badge>Custo Médio por KM</div>
            <div className={`mt-4 flex flex-wrap justify-between gap-2 text-sm ${muted}`}><span>Manutenção ({brl(maintenance)})</span><span>Combustível ({brl(fuel)})</span></div>
            <div aria-hidden="true" className="mt-2 flex gap-1.5">{['bg-[#dc0a1a]', 'bg-[#f3a10a]', 'bg-[var(--track)]', 'bg-[var(--track)]', 'bg-[var(--track)]'].map((color, i) => <span key={i} className={`h-2.5 flex-1 rounded-full ${color}`} />)}</div>
          </section>
          <section className="relative isolate overflow-hidden rounded-[26px] bg-linear-to-br from-[#e51a09] to-[#aa0007] p-5 text-white">
            <span aria-hidden="true" className="pointer-events-none absolute top-5 right-0 -z-10 text-[96px] leading-none font-black tracking-tighter text-white/10">FIAT</span>
            <div className="flex flex-wrap justify-between gap-2"><p className="text-xs font-extrabold tracking-widest uppercase">Dica do manual Fiat</p><span className="text-xs font-semibold">Recomendação do fabricante</span></div>
            <h2 className="mt-3 max-w-[260px] text-[24px] leading-tight font-extrabold tracking-tight">Inspeção Preventiva de Filtros e Correias</h2>
            <p className="mt-2 text-sm leading-relaxed">A troca no prazo recomendado ajuda a manter o consumo e o funcionamento do motor. Confirme os intervalos no manual da sua versão.</p>
            <button onClick={() => newEntry('Serviço')} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-extrabold text-[#b5000b]"><Icon name="tool" size={17} /> Registrar serviço</button>
          </section>
        </>}
        {page === 'Plano' && <>
          <section className={`${card} p-4`}>
            <Badge>PLANO OFICIAL FIAT</Badge><h2 className="mt-2 text-[26px] font-extrabold tracking-[-.05em]">Plano de Manutenção</h2>
            <p className={`mt-1 text-sm leading-relaxed ${muted}`}>Revisões do Fiat 500 com progresso por quilometragem. Marque os itens executados para acompanhar o que falta antes da próxima revisão.</p>
            <div className="my-3 grid grid-cols-3 gap-1.5">{[[reviews.filter(complete).length, 'Concluídas', 'text-[var(--green)]'], [reviews.filter(r => !complete(r)).length, 'Pendentes', ''], [overdue, 'Vencidos', 'text-[var(--red)]']].map(([n, label, color]) => <div key={label} className={`${tile} py-2 text-center`}><p className={`text-xl font-black ${color}`}>{n}</p><p className={`text-xs font-bold uppercase ${muted}`}>{label}</p></div>)}</div>
            <button onClick={() => setModal('odo')} className={`flex min-h-11 items-center gap-2 text-sm ${muted}`}><Icon name="calendar" size={16} /> Hodômetro atual: <strong className="text-[var(--ink)]">{num(odo)} km</strong></button>
          </section>
          <section className={`${card} p-4`}><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-extrabold">Conexão Google</h3><Badge tone="gray">Não conectada</Badge></div><p className={`my-2 text-sm ${muted}`}>A sincronização com o Google Agenda não está disponível na prévia.</p><button onClick={() => setModal('alerts')} className={quiet}><Icon name="bell" size={16} /> Ver alertas da sessão</button></section>
          <SectionTitle icon="list">Revisões oficiais</SectionTitle>
          {reviews.map((r, i) => {
            const checked = done[r.km] ?? []
            const closed = complete(r)
            const last = reviews[i - 1]?.km ?? 0
            const progress = closed ? 100 : Math.min(100, Math.max(Math.round(checked.length / r.items.length * 100), r === next ? Math.round((odo - last) / (r.km - last) * 100) : 0))
            return <section key={r.km} className={`${card} p-4`}>
              <div className="flex items-center justify-between gap-2"><Eyebrow>{closed ? 'Revisão concluída' : 'Revisão programada'}</Eyebrow><Badge tone={closed ? 'green' : 'red'}>{closed ? 'Concluída' : 'Pendente'}</Badge></div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight">{r.title}</h3>
              <div className="mt-2 mb-2 flex flex-wrap justify-between gap-1 text-sm"><strong>{closed ? `${num(r.km)} KM` : odo > r.km ? `Atrasada ${num(odo - r.km)} KM` : `Faltam ${num(r.km - odo)} KM`}</strong><span className={muted}>{progress}% {closed ? 'concluído' : 'de progresso'}</span></div>
              <Progress value={progress} green={closed} label={r.title} />
              <div className="my-3">{r.items.map((item, j) => <label key={item} className={`flex min-h-11 cursor-pointer items-center gap-2.5 text-sm ${checked.includes(j) ? `${muted} line-through` : ''}`}><input type="checkbox" checked={checked.includes(j)} className="size-4 shrink-0 accent-emerald-700" onChange={() => setDone({ ...done, [r.km]: checked.includes(j) ? checked.filter(k => k !== j) : [...checked, j] })} />{item}</label>)}</div>
              <button className={`${closed ? quiet : primary} w-full`} onClick={() => setDone({ ...done, [r.km]: closed ? [] : r.items.map((_, j) => j) })}><Icon name="chevron" size={16} />{closed ? 'Reabrir revisão' : 'Marcar revisão como concluída'}</button>
            </section>
          })}
          <section className={`${card} space-y-2 p-4`}><SectionTitle icon="bell">Lembretes de manutenção</SectionTitle>{overdueItems.map(([name, type, due], i) => <div key={name} className={`${tile} flex items-center gap-2 p-2.5`}><span className={resolved.includes(i) ? 'text-[var(--green)]' : 'text-[var(--red)]'}><Icon name={resolved.includes(i) ? 'check' : 'alert'} size={17} /></span><div className="min-w-0 flex-1"><p className="text-sm font-bold">{name}</p><p className={`text-sm ${muted}`}>{type} · {resolved.includes(i) ? 'Resolvido' : odo >= due ? `Vencido há ${num(odo - due)} km` : `Previsto aos ${num(due)} km`}</p></div><button className={`${quiet} size-11 shrink-0 px-0`} aria-label={`${resolved.includes(i) ? 'Reabrir' : 'Resolver'} ${name}`} aria-pressed={resolved.includes(i)} onClick={() => setResolved(resolved.includes(i) ? resolved.filter(x => x !== i) : [...resolved, i])}><Icon name={resolved.includes(i) ? 'plus' : 'check'} size={17} /></button></div>)}</section>
        </>}
        {page === 'Custos' && <>
          <section className={`${card} p-4`}><Eyebrow>Controle financeiro</Eyebrow><h2 className="mt-2 text-[26px] font-extrabold tracking-tight">Custos do veículo</h2><p className={`mt-1 text-sm ${muted}`}>Investimento, consumo e histórico de registros.</p><div className="mt-4 grid grid-cols-2 gap-2"><label className="text-sm font-semibold">Período<select className={`${input} mt-1`} value={period} onChange={e => { setPeriod(e.target.value); setActiveBar(null) }}><option value="30">Últimos 30 dias</option><option value="90">Últimos 90 dias</option><option value="all">Todo o histórico</option></select></label><label className="text-sm font-semibold">Categoria<select className={`${input} mt-1`} value={kindFilter} onChange={e => { setKindFilter(e.target.value); setActiveBar(null) }}><option>Todos</option>{kinds.map(k => <option key={k}>{k}</option>)}</select></label></div><div className={`${tile} mt-3 p-3`}><Eyebrow>Investimento no período</Eyebrow><p className="text-[31px] font-black tracking-tight">{brl(periodTotal)}</p></div><div className="mt-2 grid grid-cols-2 gap-2">{[['Custo / km', brl(odo ? total / odo : 0)], ['Média mensal', brl(periodTotal / months)]].map(([label, value]) => <div key={label} className={`${tile} p-3`}><p className={`text-sm ${muted}`}>{label}</p><strong className="text-lg">{value}</strong></div>)}</div></section>
          <section className={`${card} p-4`}><label className="text-sm font-extrabold">Gráfico<select className={`${input} mt-1`} value={chart} onChange={e => { setChart(e.target.value); setActiveBar(null) }}>{['Despesas', 'Abastecimentos', 'Consumo', 'Manutenção'].map(c => <option key={c}>{c}</option>)}</select></label>{chartRows.some(e => e.value > 0) ? <><div className="mt-3 flex h-28 items-end gap-2" aria-label={`Gráfico: ${chart}`}>{chartRows.map((e, i) => <button key={e.id} aria-pressed={activeBar === i} aria-label={`${e.name}: ${chart === 'Consumo' ? `${num(e.value)} km/L` : brl(e.value)}`} onClick={() => setActiveBar(i)} className="flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end gap-1 rounded-lg text-xs font-semibold"><span className={`w-full max-w-12 rounded-t-md ${activeBar === i ? 'bg-[var(--blue)]' : 'bg-[#d70819]'}`} style={{ height: `${Math.max(4, e.value / Math.max(...chartRows.map(row => row.value)) * 83)}%` }} /><span>{formatDate(e.date).slice(0, 5)}</span></button>)}</div><p aria-live="polite" className={`mt-2 text-sm ${muted}`}>{activeBar != null && chartRows[activeBar] ? `${chartRows[activeBar].name}: ${chart === 'Consumo' ? `${num(chartRows[activeBar].value)} km/L` : brl(chartRows[activeBar].value)}` : 'Toque numa barra para ver o valor.'}</p></> : <p className={`mt-3 text-sm ${muted}`}>Não há dados suficientes para este gráfico.</p>}</section>
          {categories.length > 0 && <section className={`${card} p-4`}><SectionTitle icon="money">Despesas por categoria</SectionTitle><div className="mt-3 space-y-2">{categories.map(c => <div key={c.kind} className="flex justify-between gap-2 text-sm"><span>{c.kind}</span><strong>{brl(c.total)}</strong></div>)}</div></section>}
          <section className={`${card} p-4`}><SectionTitle icon="list">Extrato recente</SectionTitle><Search query={query} setQuery={setQuery} placeholder="Pesquisar registros" /><div className="mt-3 space-y-2">{records.filter(e => matches(`${e.name} ${e.kind} ${e.note ?? ''}`)).map(e => <button key={e.id} onClick={() => { setDraft(e); setModal('entry') }} className={`${tile} flex min-h-11 w-full items-center gap-2 p-3 text-left`}><div className="min-w-0 flex-1"><p className="break-words text-sm font-bold">{e.name}</p><p className={`text-sm ${muted}`}>{e.kind} · {formatDate(e.date)}</p></div><strong className="shrink-0 text-sm">{e.cost ? brl(e.cost) : '—'}</strong><Icon name="chevron" size={15} /></button>)}{!records.some(e => matches(`${e.name} ${e.kind} ${e.note ?? ''}`)) && <p className={`text-sm ${muted}`}>Nenhum registro encontrado.</p>}</div></section>
        </>}
        {page === 'Manual' && <>
          <section className={`${card} p-4`}><Eyebrow>Guia do proprietário</Eyebrow><h2 className="mt-2 text-[26px] font-extrabold tracking-tight">Manual digital</h2><p className={`text-sm ${muted}`}>Consulta rápida para o Fiat 500. Confirme as especificações no manual da sua versão.</p><button onClick={() => go('Peças')} className={`${quiet} mt-3 w-full justify-between text-[var(--red)]`}><Icon name="box" size={18} /> Catálogo de Peças <Icon name="chevron" size={16} /></button></section>
          <section className={`${card} p-4`}>
            <div aria-label="Seções do manual" className="grid grid-cols-2 gap-2">{manualTabs.map(t => <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setQuery('') }} className={tab === t ? primary : quiet}>{t}</button>)}</div>
            <Search query={query} setQuery={setQuery} placeholder={`Pesquisar em ${tab}`} />
            <div className="mt-3 space-y-2">{manual[tab].filter(row => matches(row.join(' '))).map(([code, name, detail]) => <article key={code} className={`${tile} p-3`}><Badge tone={tab === 'Luzes-Espia' ? 'amber' : 'gray'}>{code}</Badge><h3 className="mt-1 text-sm font-extrabold">{name}</h3><p className={`text-sm ${muted}`}>{detail}</p></article>)}{!manual[tab].some(row => matches(row.join(' '))) && <p className={`text-sm ${muted}`}>Nenhum item encontrado.</p>}</div>
          </section>
        </>}
        {page === 'Peças' && <>
          <section className={`${card} p-4`}><button onClick={() => go('Manual')} className="min-h-11 text-sm font-bold text-[var(--blue)]">‹ Voltar ao Manual</button><Eyebrow>Catálogo Fiat 500</Eyebrow><h2 className="mt-2 text-[26px] font-extrabold tracking-tight">Peças e equivalências</h2><p className={`text-sm ${muted}`}>Catálogo ilustrativo. Confirme o código OEM e a compatibilidade pelo chassi antes da compra.</p><Search query={query} setQuery={setQuery} placeholder="Pesquisar peça, código ou marca" /><label className="mt-3 block text-sm font-semibold">Categoria<select className={`${input} mt-1`} value={partFilter} onChange={e => setPartFilter(e.target.value)}>{['Todas', 'Filtros', 'Freios', 'Ignição'].map(t => <option key={t}>{t}</option>)}</select></label></section>
          {catalog.filter(p => (partFilter === 'Todas' || partFilter === p.category) && matches(`${p.name} ${p.category} ${p.code} ${p.equivalent}`)).map(p => <article key={p.name} className={`${card} p-4`}><Badge>{p.category}</Badge><h3 className="mt-1 text-lg font-extrabold">{p.name}</h3><p className={`mt-1 text-sm ${muted}`}>OEM: {p.code}<br />Marcas para consulta: {p.equivalent}<br />Compatibilidade: Fiat 500 1.4 8V, a confirmar<br />Vida útil: {p.life}</p><p className="mt-2 text-sm font-bold">Preço ilustrativo: {brl(p.price)}</p></article>)}
          {!catalog.some(p => (partFilter === 'Todas' || partFilter === p.category) && matches(`${p.name} ${p.category} ${p.code} ${p.equivalent}`)) && <p className={`text-sm ${muted}`}>Nenhuma peça encontrada.</p>}
        </>}
      </main>
      <nav aria-label="Navegação principal" className="z-10 grid shrink-0 grid-cols-5 items-center border-t border-[var(--line)] bg-[var(--bg)] px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))]">
        {navigation.map(({ label, icon }) => label === '+' ? <button key={label} aria-label="Novo cadastro" onClick={() => setModal('new')} className="-mt-8 grid size-[64px] cursor-pointer place-items-center justify-self-center rounded-full border-[5px] border-[var(--card)] bg-linear-to-br from-[#ff240d] to-[#ca0207] text-white shadow-[0_6px_16px_#da10144b]"><Icon name={icon} size={31} /></button> : <button key={label} onClick={() => go(label)} aria-current={page === label || (label === 'Manual' && page === 'Peças') ? 'page' : undefined} className={`flex min-h-[51px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl text-xs font-extrabold tracking-wide uppercase ${page === label || (label === 'Manual' && page === 'Peças') ? 'text-[var(--red)]' : muted}`}><Icon name={icon} size={20} />{label}</button>)}
      </nav>
      {notice && <div role="status" className="absolute right-4 bottom-[85px] left-4 z-20 rounded-xl bg-[#26262c] px-4 py-3 text-center text-sm font-semibold text-white shadow-lg">{notice}</div>}
      <dialog ref={dialog} onCancel={e => { e.preventDefault(); setModal(null) }} onClick={e => { if (e.target === e.currentTarget) setModal(null) }} aria-labelledby="sheet-title" className="fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[85dvh] w-full max-w-[460px] overflow-y-auto rounded-t-[28px] border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-2xl backdrop:bg-black/55">
        {modal && <div className="p-4 pb-[max(20px,env(safe-area-inset-bottom))]">
          <div className="mb-3 flex items-center justify-between gap-2"><h2 id="sheet-title" tabIndex={-1} className="text-xl font-extrabold tracking-tight">{{ odo: 'Atualizar Odômetro', new: 'Novo cadastro', entry: draft?.id ? 'Editar registro' : `Cadastrar ${draft?.kind ?? ''}`, alerts: 'Lembretes e alertas', settings: 'Configurações', cloud: 'Armazenamento da sessão', vehicle: 'Meu Fiat 500' }[modal]}</h2><button aria-label="Fechar" className={`${quiet} size-11 shrink-0 px-0`} onClick={() => setModal(null)}><Icon name="close" size={20} /></button></div>
          {(modal === 'cloud' || modal === 'vehicle') && <button type="button" onClick={() => setModal('settings')} className="mb-2 min-h-11 rounded-lg text-sm font-bold text-[var(--blue)]">‹ Voltar às configurações</button>}
          {modal === 'settings' && <div className="space-y-2">
            <button type="button" role="switch" aria-checked={dark} aria-label="Tema escuro" onClick={() => setDark(value => !value)} className={`${tile} flex min-h-11 w-full cursor-pointer items-center gap-3 p-3 text-left text-sm`}>
              <Icon name={dark ? 'sun' : 'moon'} /><span className="min-w-0 flex-1"><strong className="block">Tema escuro</strong><span className={muted}>{dark ? 'Ativado' : 'Desativado'}</span></span>
              <span aria-hidden="true" className={`flex h-6 w-11 shrink-0 items-center rounded-full border border-[var(--muted)] px-0.5 ${dark ? 'justify-end bg-[#c70016]' : 'bg-[var(--track)]'}`}><span className={`size-4 rounded-full ${dark ? 'bg-white' : 'bg-[var(--muted)]'}`} /></span>
            </button>
            {settingsLinks.map(({ label, detail, icon, action }) => <button type="button" key={label} onClick={action} className={`${tile} flex min-h-11 w-full cursor-pointer items-center gap-3 p-3 text-left text-sm`}>
              <Icon name={icon} /><span className="min-w-0 flex-1"><strong className="block">{label}</strong><span className={muted}>{detail}</span></span><Icon name="chevron" size={16} />
            </button>)}
          </div>}
          {modal === 'odo' && <form className="space-y-3" onSubmit={e => { e.preventDefault(); setOdo(Number(new FormData(e.currentTarget).get('km'))); setModal(null); setNotice('Hodômetro e indicadores atualizados.') }}><Field name="km" label="Quilometragem atual (km)" type="number" value={odo} min={0} required /><p className={`text-sm ${muted}`}>Os prazos de revisão, os alertas e o custo por km são recalculados automaticamente.</p><button className={`${primary} w-full`}>Salvar hodômetro</button></form>}
          {modal === 'new' && <div className="grid grid-cols-2 gap-2">{kinds.map(k => <button className={quiet} key={k} onClick={() => newEntry(k)}>{k}</button>)}</div>}
          {modal === 'entry' && draft && <form key={draft.id || draft.kind} className="space-y-3" onSubmit={saveEntry}><Field name="name" label="Nome" value={draft.name} required /><div className="grid grid-cols-2 gap-2"><Field name="cost" label="Valor (R$)" type="number" value={draft.cost} min={0} step="0.01" /><Field name="date" label="Data" type="date" value={draft.date} required /></div>{(draft.kind === 'Abastecimento' || draft.kind === 'Serviço') && <div className="grid grid-cols-2 gap-2"><Field name="odo" label="Hodômetro (km)" type="number" value={draft.odo} min={0} />{draft.kind === 'Abastecimento' && <Field name="liters" label="Litros" type="number" value={draft.liters} min={0.01} step="0.01" required />}</div>}<Field name="note" label="Observações" value={draft.note} /><button className={`${primary} w-full`}>Salvar registro</button>{draft.id && <button type="button" className={`${quiet} w-full text-[var(--red)]`} onClick={() => { if (!window.confirm('Excluir este registro?')) return; setEntries(entries.filter(e => e.id !== draft.id)); setModal(null); setNotice('Registro excluído.') }}>Excluir registro</button>}</form>}
          {modal === 'alerts' && <div className="space-y-3"><p className={`text-sm ${muted}`}>{overdue ? `${overdue} lembretes de manutenção vencidos.` : 'Nenhum lembrete de manutenção vencido.'} Os alertas aparecem nesta prévia, sem notificações do Android.</p>{entries.filter(e => e.kind === 'Lembrete').map(e => <button key={e.id} className={`${quiet} w-full justify-between`} onClick={() => { setDraft(e); setModal('entry') }}><span>{e.name}</span><span>{formatDate(e.date)}</span></button>)}<button className={`${primary} w-full`} onClick={() => go('Plano')}>Abrir plano de manutenção</button></div>}
          {modal === 'cloud' && <p className={`text-sm leading-relaxed ${muted}`}>Esta prévia não usa banco de dados. Alterações e cadastros ficam na sessão atual e são apagados ao recarregar.</p>}
          {modal === 'vehicle' && <form className="space-y-3" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); setVehicle(Object.fromEntries(Object.keys(vehicle).map(k => [k, String(data.get(k) ?? '')])) as typeof vehicle); setImageFailed(false); setModal(null); setNotice('Dados do veículo atualizados.') }}><Field name="title" label="Modelo e versão" value={vehicle.title} required /><div className="grid grid-cols-2 gap-2"><Field name="year" label="Ano" value={vehicle.year} required /><Field name="plate" label="Placa / identificação" value={vehicle.plate} /></div><Field name="color" label="Cor" value={vehicle.color} /><Field name="photo" label="URL da foto" type="url" value={vehicle.photo} /><Field name="tech" label="Dados técnicos" value={vehicle.tech} /><button className={`${primary} w-full`}>Salvar veículo</button></form>}
        </div>}
      </dialog>
    </div>
  )
}

function Search({ query, setQuery, placeholder }: { query: string; setQuery: (s: string) => void; placeholder: string }) {
  return <label className="relative mt-3 block"><span className={`pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 ${muted}`}><Icon name="search" size={18} /></span><input aria-label={placeholder} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={placeholder} className={`${input} pl-9 placeholder:text-[var(--muted)]`} /></label>
}
function Field({ name, label, type = 'text', value, min, step, required }: { name: string; label: string; type?: string; value?: string | number; min?: number; step?: string; required?: boolean }) {
  return <label className="block min-w-0 text-sm font-semibold">{label}<input className={`${input} mt-1`} name={name} type={type} defaultValue={value} min={min} step={step} required={required} /></label>
}
