const fs=require('fs'),assert=require('assert')
const frames=require('child_process').execFileSync('ffmpeg',['-loglevel','error','-i','pipe:0','-vf','fps=10,scale=48:27','-pix_fmt','rgba','-f','rawvideo','pipe:1'],{input:Buffer.from(fs.readFileSync('CueForge.html','utf8').split('base64,')[1].split('"')[0],'base64')})
const elem=()=>({style:{},children:[],add(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]},querySelector(){return {}},firstChild:{},set innerHTML(x){this.children=[elem(),elem()];this.lastChild=this.children[1]},getContext(){return {scale(){},fillRect(){},drawImage(){},getImageData(){let n=Math.round(probeEl.currentTime*10)*5184;return {data:frames.subarray(n,n+5184)}}}}})
let probeEl,items={},window={},Option=class{},document={getElementById(id){return items[id]??=Object.assign(elem(),{paused:true,currentTime:0,pause(){},value:'.7'})},createElement(tag){if(tag==='video')return probeEl={currentTime:0,set src(x){this.onloadeddata()},set currentTime(t){this.t=t;this.onseeked()},get currentTime(){return this.t||0},removeAttribute(){},load(){}};return elem()}}
eval(fs.readFileSync('CueForge.html','utf8').split('<script>')[1].split('</script>')[0]+`
;(async()=>{
v.duration=8;v.onloadedmetadata()
let result;download=b=>result=b;$('save').onclick()
let wav=Buffer.from(await result.arrayBuffer())
assert.equal(wav.length,1536044);assert.equal(wav.readUInt32LE(24),48000)
assert(!wav.subarray(44,44+5760*4).some(Boolean))
assert(wav.subarray(44+5760*4,44+6000*4).some(Boolean))
cues=[];await $('scan').onclick();assert.deepEqual(cues.map(c=>c.t),[2,4,6])
$('undo').onclick();assert.equal(cues.length,0)
add(3);$('del').onclick();assert.equal(cues.length,0)
console.log('WAV and cue tests passed')
})()`)
