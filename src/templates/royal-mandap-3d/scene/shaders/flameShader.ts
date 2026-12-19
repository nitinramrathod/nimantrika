export const flameVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Realistic organic upward flame turbulence
    float h = uv.y;
    float sway = sin(uTime * 7.5 + pos.y * 5.5) * 0.08 * h;
    float flutter = cos(uTime * 13.0 + pos.x * 8.0 + pos.y * 4.0) * 0.045 * h * h;
    pos.x += sway + flutter;
    pos.z += cos(uTime * 6.2 + pos.y * 4.2) * 0.06 * h;
    pos *= uScale;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const flameFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float y = vUv.y;
    float x = (vUv.x - 0.5) * 2.0;

    // Upward advected FBM fire turbulence
    float turb = fbm(vec2(x * 2.6, y * 3.8 - uTime * 3.4));
    float distortedX = abs(x + (turb - 0.5) * 0.45 * y);

    float widthAtY = mix(0.75, 0.04, pow(y, 0.7));
    float flameMask = 1.0 - smoothstep(widthAtY * 0.32, widthAtY, distortedX);
    flameMask *= smoothstep(0.0, 0.14, y) * (1.0 - smoothstep(0.68, 1.0, y + (turb - 0.5) * 0.25));

    // Realistic blackbody-inspired fire gradient: blue-white base -> bright yellow -> orange -> ember red
    vec3 baseBlue = vec3(0.45, 0.65, 1.0);
    vec3 whiteHot = vec3(1.0, 0.98, 0.86);
    vec3 amber = vec3(1.0, 0.56, 0.08);
    vec3 crimsonTip = vec3(0.85, 0.16, 0.02);

    vec3 col = mix(baseBlue, whiteHot, smoothstep(0.02, 0.18, y));
    col = mix(col, amber, smoothstep(0.22, 0.58, y));
    col = mix(col, crimsonTip, smoothstep(0.58, 0.92, y));

    float flicker = 0.85 + 0.25 * turb;
    float alpha = clamp(flameMask * flicker * 1.25, 0.0, 1.0);
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(col * (1.35 + turb * 0.5), alpha);
  }
`;
