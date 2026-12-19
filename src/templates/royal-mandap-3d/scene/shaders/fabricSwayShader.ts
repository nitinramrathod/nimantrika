export const fabricVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);

    vec3 pos = position;
    // Pin top edge (uv.y == 1.0), let bottom & middle sway in evening breeze
    float pin = 1.0 - uv.y;
    float wave1 = sin(pos.x * 2.2 + uTime * 1.6) * uAmplitude * pin;
    float wave2 = cos(pos.y * 1.8 + uTime * 1.2) * (uAmplitude * 0.5) * pin;
    pos.z += wave1 + wave2;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const fabricFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uTrimColor;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    // Silk sheen + subtle golden zari border at bottom
    float sheen = 0.72 + 0.28 * abs(vNormal.z);
    float border = smoothstep(0.08, 0.03, vUv.y);
    vec3 col = mix(uColor * sheen, uTrimColor * 1.15, border);
    gl_FragColor = vec4(col, 0.96);
  }
`;
