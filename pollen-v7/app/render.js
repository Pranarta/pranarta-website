// The tone fields are playable as soon as the lightweight audio bundle
// runs. Upgrade the pre-rendered shell to WebGL without changing targets.
import {createInstrument} from '../src/instrument.js'
window.createPan=createInstrument
window.dispatchEvent(new Event('pranarta-ready'))
