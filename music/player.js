// One unlocked context across screens. Decode only the current cue and cache
// the last two for quick trips to the garden. Leave the cinematic independent.
window.createGameScore = function(settings, save) {
  let context, current, wanted, pending, request = 0, retry = 0
  const cache = new Map()
  const enabled = () => settings.music !== false
  // Fight sounds share the music's context, so one tap unlocks both on iPhone.
  const EFFECTS = ['bite','hit','crit','miss','splat','death','eat','burp','dog','cat','rat','bird','lizard','frog',
    'fart','fire','splash','bonk','smash','trap','boom','heal','boots','crunch','scuff','paddle','iron','shards','timber','swoop','challenge','warning','bin-common','bin-rare','bin-legendary']
  const sounds = new Map(), lastPlayed = {}
  let bus, wantEffects = false, loadingEffects = false
  const effectsOn = () => settings.effects !== false
  // One bed of sound at a time. A superseded decode must never restart the old board.
  let zone=null,air=null,airJob=null,airCache=null
  const ambienceOn=()=>settings.ambience??settings.effects!==false
  function fadeAir(){
    if(airJob){airJob.abort();airJob=null}
    if(!air)return
    const {voice,level}=air,t=context.currentTime
    air=null
    level.gain.cancelScheduledValues(t)
    level.gain.setValueAtTime(level.gain.value,t)
    level.gain.linearRampToValueAtTime(0,t+.18)
    voice.stop(t+.19)
  }
  async function startAir(){
    if(zone===null||air||airJob||!ambienceOn()||!context||document.hidden)return
    const job=airJob=new AbortController(),region=zone
    try{
      let buf=airCache?.region===region?airCache.buf:null
      if(!buf){
        const res=await fetch('sfx/air'+region+'.mp3',{signal:job.signal})
        if(!res.ok)throw Error(res.status)
        buf=await context.decodeAudioData(await res.arrayBuffer())
      }
      if(job!==airJob||zone!==region||!ambienceOn())return
      airCache={region,buf}
      const voice=context.createBufferSource(),level=context.createGain()
      voice.buffer=buf
      // The outer half-second on either side contains matching preroll and tail.
      voice.loop=true;voice.loopStart=.5;voice.loopEnd=12.5
      voice.connect(level).connect(context.destination)
      level.gain.setValueAtTime(0,context.currentTime)
      level.gain.linearRampToValueAtTime(.20,context.currentTime+.65)
      voice.onended=()=>{voice.disconnect();level.disconnect()}
      voice.start(0,.5)
      air={voice,level}
    }catch(e){if(job===airJob)console.warn('Ambience unavailable',region,e)}
    finally{if(job===airJob)airJob=null}
  }
  function regionSound(region){
    if(zone!==region){fadeAir();zone=region}
    if(zone!==null)wake()
  }
  function toggleAmbience(value){
    settings.ambience=value
    save()
    if(value)wake();else fadeAir()
  }
  function step(t,region,index,fast){
    if(!t||index%(fast?3:2)!==1)return
    const wet=t.water||t.t==='w'||t.wet||t.slick
    const name=wet?'paddle':t.bridge||t.gold||region===5||region===1?'boots':t.dry||t.t==='T'||region===2?'crunch':'scuff'
    effect(name,{gain:.24,rate:index%4===1?1:1.14})
  }
  function scenery(k){
    if(/^(jar|statue|catnip|pillar|termite)$/.test(k))effect('shards',{gain:.62})
    if(/^(hive|deadtree|acacia|crate|barrel|pew|bridge|donations)$/.test(k))effect('timber',{gain:.64})
    if(/^(barrier|mower|car|jeep|gong|bell|trolley|valve|drum|junk)$/.test(k))effect('iron',{rate:k==='gong'?.58:1,gain:.6})
  }
  // Legacy cues keep their original masters. Match their perceived playback level
  // to the new loops, with a small lift for fights and headroom for effects.
  const trims = {victory:.83,defeat:.94,'nile-boss':.44,shop:1,
    battle:1.08,tough:1.08,landlord:1.07,'sewer-battle':1.12,'sewer-tough':1.12,'big-keith':1.12}
  function fadeOut(duration=.14) {
    if (!current) return
    const {voice, level} = current, now = context.currentTime
    current = null
    level.gain.cancelScheduledValues(now)
    level.gain.setValueAtTime(level.gain.value, now)
    level.gain.linearRampToValueAtTime(0, now + duration)
    voice.stop(now + duration + .01)
  }
  function wake() {
    if (!(enabled() || (wantEffects && effectsOn()) || (zone!==null && ambienceOn())) || document.hidden) return
    try {
      if (!context) {
        context = new (window.AudioContext || window.webkitAudioContext)()
        const unlock = context.createBufferSource()
        unlock.buffer = context.createBuffer(1, 1, context.sampleRate)
        unlock.connect(context.destination)
        unlock.start()
      }
      if (context.state !== 'running') context.resume().catch(()=>{})
    } catch (_) { return }
    if (enabled() && wanted && !pending && current?.name !== wanted) load(wanted, request)
    if (wantEffects && effectsOn()) fetchEffects()
    startAir()
  }
  async function fetchEffects() {
    if (loadingEffects || sounds.size === EFFECTS.length) return
    loadingEffects = true
    await Promise.all(EFFECTS.filter(name => !sounds.has(name)).map(async name => {
      try {
        const response = await fetch('sfx/' + name + '.mp3')
        if (!response.ok) throw Error(response.status)
        sounds.set(name, await context.decodeAudioData(await response.arrayBuffer()))
      } catch (error) { console.warn('Sound unavailable',name,error) }
    }))
    loadingEffects = false
  }
  function loadEffects() { wantEffects = true; wake() }
  // Plays now or not at all: a sound that turns up late is worse than none.
  function effect(name, {rate = 1, gain = 1, delay = 0, fixed = false} = {}) {
    const buffer = sounds.get(name)
    if (!buffer || !effectsOn() || document.hidden || context.state !== 'running') return
    const now = context.currentTime
    if (now - (lastPlayed[name] ?? -1) < .07) return   // one splash for a whole crowd, not eight at once
    lastPlayed[name] = now
    if (!bus) {
      bus = context.createDynamicsCompressor()   // holds the peaks down when several land together
      bus.threshold.value = -8; bus.ratio.value = 8; bus.attack.value = .002; bus.release.value = .12
      bus.connect(context.destination)
    }
    const voice = context.createBufferSource(), level = context.createGain()
    voice.buffer = buffer
    voice.playbackRate.value = rate * (fixed || EFFECTS.indexOf(name)>=22 ? 1 : .94 + Math.random() * .12)
    level.gain.value = 1.3 * gain
    voice.connect(level).connect(bus)
    voice.onended = () => {voice.disconnect();level.disconnect()}
    voice.start(now + delay)
    return () => {try{level.gain.setTargetAtTime(0,context.currentTime,.03);voice.stop(context.currentTime+.2)}catch(_){}}   // for a sound that can be cut short
  }
  function toggleEffects(value) { settings.ambience ??= ambienceOn(); settings.effects = value; save(); wake() }
  async function load(name, token) {
    const job = pending = new AbortController()
    try {
      let buffer = cache.get(name)
      if (!buffer) {
        const response = await fetch(name === 'shop' ? 'music/shop.mp3?v=sid48' : 'music/' + name + '.mp3?v=score2', {signal:job.signal})
        if (!response.ok) throw Error(response.status)
        buffer = await context.decodeAudioData(await response.arrayBuffer())
        if (token !== request) return
        if (cache.size >= 2) cache.delete(cache.keys().next().value)
        cache.set(name, buffer)
      }
      if (token !== request || !enabled()) return
      const result = name === 'victory' || name === 'defeat'
      const ramp = result ? .09 : .42
      const voice = context.createBufferSource(), level = context.createGain()
      voice.buffer = buffer
      voice.loop = !result
      voice.connect(level).connect(context.destination)
      level.gain.setValueAtTime(0, context.currentTime)
      level.gain.linearRampToValueAtTime(.63 * (trims[name] || 1), context.currentTime + ramp)
      voice.start()
      // Only fade the outgoing loop once the incoming audio has actually started.
      fadeOut(ramp)
      current = {voice, level, name}
      voice.onended = () => {voice.disconnect();level.disconnect()}
    } catch (error) {
      if (token === request) {
        fadeOut()
        console.warn('Music unavailable',name,error)
        if (!retry) retry = setTimeout(wake, 1800)
      }
    } finally { if (job === pending) pending = null }
  }
  function play(name) {
    if (name === wanted) return
    wanted = name
    request++
    clearTimeout(retry); retry = 0
    pending?.abort(); pending = null
    if (!wanted) fadeOut()
    else {
      if (wanted==='victory' || wanted==='defeat') fadeOut(.12)
      wake()
    }
  }
  function toggle(value) {
    settings.music = value
    save()
    const track = wanted
    play(null)
    play(track)
  }
  for (const event of ['click','touchend','keydown']) document.addEventListener(event,wake,true)
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) context?.suspend().catch(()=>{})
    else if (wanted || wantEffects) wake()
  })
  window.addEventListener('pageshow',()=>{if(wanted||wantEffects) wake()})
  return {play,toggle,enabled,effect,loadEffects,effectsOn,toggleEffects,regionSound,ambienceOn,toggleAmbience,step,scenery}
}
