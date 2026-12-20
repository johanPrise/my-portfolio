// Au-delà, l'image est étirée : le flou des rubans ne le montre pas
const MAX_WIDTH = 1600

const VERTEX = 'attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}'

// Rubans de soie bleus et violets qui ondulent lentement
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform vec2 uMouse;
uniform float uTime;

float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}

void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec2 p=(gl_FragCoord.xy-.5*uSize)/uSize.y;
  p+=uMouse*.035;
  float c=cos(.62),s=sin(.62);
  vec2 q=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
  float t=uTime*.16;

  vec3 col=mix(vec3(.015,.02,.22),vec3(.17,.07,.56),smoothstep(-.1,1.1,uv.y+(.5-uv.x)*.5));

  for(int i=0;i<6;i++){
    float f=float(i);
    float wave=sin(q.x*(1.15+f*.22)+t*(1.+f*.13)+f*1.7)*.2
              +sin(q.x*2.4-t*.8+f*2.9)*.06;
    float d=q.y-(.78-f*.3)-wave;
    float edge=smoothstep(-.003,.003,-d);
    float fall=exp(d*(2.6+f*.35));
    vec3 tint=mix(vec3(.36,.3,.95),vec3(.04,.33,.95),f/5.);
    tint=mix(tint,vec3(.5,.68,1.),.28*(.5+.5*sin(q.x*1.6+f+t)));
    col=mix(col,tint,edge*min(fall,1.)*.62);
    col*=1.-.4*(1.-edge)*exp(-d*9.);
    col+=vec3(.6,.75,1.)*exp(-abs(d)*190.)*(.1+.28*pow(.5+.5*sin(q.x*2.+f*2.3-t*1.4),3.));
  }

  col*=.92-.22*length(uv-.5);
  col+=(hash(gl_FragCoord.xy)-.5)/160.;
  gl_FragColor=vec4(col,1.);
}`

const createProgram = (gl) => {
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    return program
}

// Un seul triangle, assez grand pour couvrir tout l'écran
const coverScreen = (gl, program) => {
    const position = gl.getAttribLocation(program, 'position')
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
}

/**
 * Prépare le dessin du fond animé. Renvoie `render(seconds, pointer)`,
 * ou null si la carte graphique n'est pas disponible.
 */
const createRenderer = (canvas) => {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl || gl.isContextLost()) return null

    const program = createProgram(gl)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Fond animé impossible', gl.getProgramInfoLog(program))
        return null
    }
    gl.useProgram(program)
    coverScreen(gl, program)

    const size = gl.getUniformLocation(program, 'uSize')
    const mouse = gl.getUniformLocation(program, 'uMouse')
    const time = gl.getUniformLocation(program, 'uTime')

    const fitToScreen = () => {
        const scale = Math.min(1, MAX_WIDTH / canvas.clientWidth)
        const width = Math.round(canvas.clientWidth * scale)
        const height = Math.round(canvas.clientHeight * scale)
        if (canvas.width === width && canvas.height === height) return
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
    }

    return (seconds, pointer) => {
        fitToScreen()
        gl.uniform2f(size, canvas.width, canvas.height)
        gl.uniform2f(mouse, pointer.x, pointer.y)
        gl.uniform1f(time, seconds)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
}

export default createRenderer
