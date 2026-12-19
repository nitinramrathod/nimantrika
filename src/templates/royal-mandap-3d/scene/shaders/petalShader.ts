export const petalVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    vec3 pos = position;

    // Gentle falling & swirling marigold/rose petals
    float t = uTime * aSpeed + aPhase * 10.0;
    pos.y = mod(pos.y - t * 0.7, 16.0) - 1.0;
    pos.x += sin(t * 0.9 + aPhase) * 0.8;
    pos.z += cos(t * 0.7 + aPhase) * 0.8 + uScroll * 2.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (220.0 / max(1.0, -mvPosition.z));
    vAlpha = smoothstep(-1.0, 1.5, pos.y) * (1.0 - smoothstep(12.5, 15.0, pos.y));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const petalFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.12, d);
    vec3 col = mix(uColorA, uColorB, fract(vPhase * 3.17));
    gl_FragColor = vec4(col, soft * vAlpha * 0.9);
  }
`;
