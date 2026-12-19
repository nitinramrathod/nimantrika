export const skyVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const skyFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIsDark;
  varying vec3 vWorldPosition;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float y = clamp(dir.y, -0.1, 1.0);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

    // Day -> Golden Sunset -> Royal Starry Night sky gradients
    vec3 dayHorizon = vec3(0.83, 0.92, 0.99);
    vec3 dayZenith = vec3(0.22, 0.54, 0.86);

    vec3 sunsetHorizon = vec3(0.99, 0.62, 0.30);
    vec3 sunsetZenith = vec3(0.28, 0.16, 0.40);

    vec3 nightHorizon = vec3(0.14, 0.08, 0.20);
    vec3 nightZenith = vec3(0.02, 0.02, 0.07);

    vec3 horizon = mix(dayHorizon, sunsetHorizon, smoothstep(0.0, 0.55, uIsDark));
    horizon = mix(horizon, nightHorizon, smoothstep(0.45, 1.0, uIsDark));

    vec3 zenith = mix(dayZenith, sunsetZenith, smoothstep(0.0, 0.55, uIsDark));
    zenith = mix(zenith, nightZenith, smoothstep(0.45, 1.0, uIsDark));

    vec3 col = mix(horizon, zenith, smoothstep(0.0, 0.65, max(0.0, y)));

    // Sun (day/sunset) & Moon (night)
    vec3 sunDir = normalize(vec3(0.45, mix(0.42, 0.14, smoothstep(0.0, 0.6, uIsDark)), -0.78));
    float sunDot = max(0.0, dot(dir, sunDir));
    float sunDisc = smoothstep(0.9985, 0.9996, sunDot) * (1.0 - smoothstep(0.55, 0.85, uIsDark));
    float sunHalo = pow(sunDot, 10.0) * (1.0 - smoothstep(0.65, 1.0, uIsDark));
    col += vec3(1.0, 0.85, 0.55) * sunHalo * 0.55;
    col += vec3(1.0, 0.96, 0.82) * sunDisc * 1.4;

    vec3 moonDir = normalize(vec3(-0.35, 0.44, -0.82));
    float moonDot = max(0.0, dot(dir, moonDir));
    float moonMask = smoothstep(0.5, 0.9, uIsDark);
    float moonDisc = smoothstep(0.9988, 0.9995, moonDot) * moonMask;
    float moonHalo = pow(moonDot, 18.0) * moonMask;
    col += vec3(0.68, 0.78, 0.98) * moonHalo * 0.4;
    col += vec3(0.96, 0.97, 1.0) * moonDisc * 1.2;

    // Volumetric procedural clouds
    if (y > 0.02) {
      vec2 cloudUv = dir.xz / (y + 0.18) * 1.4 + vec2(uTime * 0.012, uTime * 0.005);
      float c = fbm(cloudUv);
      float cloudDensity = smoothstep(0.46, 0.78, c) * smoothstep(0.02, 0.25, y);

      vec3 dayCloud = vec3(1.0, 0.99, 0.96);
      vec3 sunsetCloud = vec3(1.0, 0.72, 0.48);
      vec3 nightCloud = vec3(0.16, 0.14, 0.26);

      vec3 cloudCol = mix(dayCloud, sunsetCloud, smoothstep(0.0, 0.55, uIsDark));
      cloudCol = mix(cloudCol, nightCloud, smoothstep(0.45, 1.0, uIsDark));
      col = mix(col, cloudCol, cloudDensity * mix(0.75, 0.35, uIsDark));
    }

    // Twinkling stars in upper sky at dusk/night
    if (h > 0.52 && uIsDark > 0.4) {
      vec3 starGrid = floor(dir * 180.0);
      float s = hash3(starGrid);
      if (s > 0.991) {
        float twinkle = 0.5 + 0.5 * sin(uTime * 2.8 + s * 110.0);
        float starMask = smoothstep(0.52, 0.72, h) * smoothstep(0.4, 0.85, uIsDark);
        col += vec3(1.0, 0.94, 0.80) * twinkle * starMask;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;
