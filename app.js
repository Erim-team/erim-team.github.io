const channels = {
  rpm: {
    label: 'SHAFT SPEED',
    domain: [1710, 1890],
    format: (value) => Math.round(value).toLocaleString('en-US'),
  },
  vibration: {
    label: 'RMS VIBRATION',
    domain: [0.85, 1.65],
    format: (value) => value.toFixed(2),
  },
  temperature: {
    label: 'BEARING TEMPERATURE',
    domain: [45, 50],
    format: (value) => value.toFixed(1),
  },
}

const channelNames = Object.keys(channels)
const readouts = Object.fromEntries(channelNames.map((key) => [key, document.getElementById(key + '-value')]))
const plotLabel = document.getElementById('plot-label')
const traceLine = document.getElementById('trace-line')
const traceArea = document.getElementById('trace-area')
const toggle = document.getElementById('feed-toggle')
const status = document.getElementById('feed-status')
const statusText = status.querySelector('span')
const selectors = document.querySelectorAll('[data-channel]')
const windowSeconds = 12
const points = 72
const samplePeriod = 250
let elapsed = 0
let channel = 'vibration'
let timer

function signals(time) {
  return {
    rpm: 1800 + 53 * Math.sin(time * 0.51) + 18 * Math.sin(time * 1.9),
    vibration: 1.24 + 0.17 * Math.sin(time * 2.3) + 0.11 * Math.sin(time * 5.7),
    temperature: 47.6 + 1.32 * Math.sin(time * 0.34) + 0.27 * Math.sin(time * 1.21),
  }
}

function render() {
  const latest = signals(elapsed)
  for (const key of channelNames) {
    readouts[key].textContent = channels[key].format(latest[key])
  }
  const { label, domain: [min, max] } = channels[channel]
  plotLabel.textContent = label
  const path = Array.from({ length: points }, (_, index) => {
    const progress = index / (points - 1)
    const value = signals(elapsed + (progress - 1) * windowSeconds)[channel]
    const y = 108 - ((value - min) / (max - min)) * 98
    return (index === 0 ? 'M' : 'L') + (360 * progress).toFixed(2) + ' ' + y.toFixed(2)
  }).join(' ')
  traceLine.setAttribute('d', path)
  traceArea.setAttribute('d', path + 'V118H0Z')
}

function setPlaying(playing) {
  window.clearInterval(timer)
  timer = undefined
  if (playing) {
    timer = window.setInterval(() => {
      elapsed += samplePeriod / 1000
      render()
    }, samplePeriod)
  }
  status.classList.toggle('paused', !playing)
  statusText.textContent = playing ? 'LIVE' : 'PAUSED'
  toggle.textContent = playing ? 'Pause feed' : 'Resume feed'
}

for (const button of selectors) {
  button.addEventListener('click', () => {
    channel = button.dataset.channel
    for (const option of selectors) {
      option.setAttribute('aria-pressed', String(option === button))
    }
    render()
  })
}

toggle.addEventListener('click', () => setPlaying(timer === undefined))
render()
setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
