export const waterVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 worldBase = modelMatrix * vec4(pos, 1.0);

    // Multi-directional gentle lake swell
    float w1 = sin(worldBase.x * 0.42 + uTime * 1.35) * 0.065;
    float w2 = cos(worldBase.z * 0.38 - uTime * 1.05) * 0.055;
    float w3 = sin((worldBase.x + worldBase.z) * 0.65 + uTime * 1.7) * 0.03;

    pos.z += (w1 + w2 + w3);
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const waterFragmentShader = /* glsl */ `
  #ifdef GL_ES
  precision highp float;
  #endif

  uniform float uTime;
  uniform float uNightMix;
  uniform vec3 uBoatPos;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  // Mobile-safe hash without large constants that overflow mediump
  float hash(vec2 p) {
    vec2 p2 = mod(p, 289.0);
    return fract(sin(dot(p2, vec2(12.9898, 78.233))) * 4375.5453);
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

  float waveHeight(vec2 p, float t) {
    float n1 = noise(p * 0.45 + vec2(t * 0.28, -t * 0.22));
    float n2 = noise(p * 0.95 - vec2(t * 0.35, t * 0.3));
    float swell = sin(p.x * 0.8 + t * 1.4) * cos(p.y * 0.7 - t * 1.1) * 0.35;
    return n1 * 0.5 + n2 * 0.3 + swell * 0.2;
  }

  void addIslandRipple(vec2 xz, vec2 center, float radius, inout float shoreWave, inout float shoreFoam) {
    float di = length(xz - center);
    float ringDist = di - radius;
    if (ringDist > -0.6 && ringDist < 3.5) {
      shoreWave += sin(di * 4.0 - uTime * 3.0) * exp(-max(0.0, ringDist) * 0.9) * 0.18;
      shoreFoam += smoothstep(0.55, 0.0, abs(ringDist - 0.15 + sin(uTime * 2.0 + di) * 0.12)) * 0.35;
    }
  }

  void main() {
    vec2 xz = vWorldPos.xz;

    float eps = 0.14;
    float hC = waveHeight(xz, uTime);
    float hX = waveHeight(xz + vec2(eps, 0.0), uTime);
    float hZ = waveHeight(xz + vec2(0.0, eps), uTime);

    // Expanding circular boat wake ripples around uBoatPos
    float dBoat = length(xz - uBoatPos.xz);
    float boatRipple = sin(dBoat * 4.5 - uTime * 6.5) * exp(-dBoat * 0.22) * 0.32;

    // Unrolled island shore ripples (avoids GLSL ES 1.00 array issues on mobile)
    float shoreFoam = 0.0;
    float shoreWave = 0.0;
    addIslandRipple(xz, vec2(-6.0, 22.0), 5.1, shoreWave, shoreFoam);
    addIslandRipple(xz, vec2(8.0, 10.0), 5.3, shoreWave, shoreFoam);
    addIslandRipple(xz, vec2(-7.0, -2.0), 5.9, shoreWave, shoreFoam);
    addIslandRipple(xz, vec2(7.0, -14.0), 5.8, shoreWave, shoreFoam);
    addIslandRipple(xz, vec2(-3.0, -26.0), 5.6, shoreWave, shoreFoam);

    vec3 normal = normalize(vec3(
      (hC - hX) * 2.8 + boatRipple * 0.5,
      1.0,
      (hC - hZ) * 2.8 + shoreWave * 0.5
    ));

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnelBase = clamp(1.0 - max(0.0, dot(viewDir, normal)), 0.0001, 1.0);
    float fresnel = pow(fresnelBase, 3.2);

    vec3 dayDeep = vec3(0.05, 0.34, 0.52);
    vec3 dayReflect = vec3(0.62, 0.86, 0.98);

    vec3 sunsetDeep = vec3(0.16, 0.14, 0.34);
    vec3 sunsetReflect = vec3(0.95, 0.58, 0.34);

    vec3 nightDeep = vec3(0.02, 0.04, 0.12);
    vec3 nightReflect = vec3(0.20, 0.26, 0.46);

    vec3 deepCol = mix(dayDeep, sunsetDeep, smoothstep(0.0, 0.55, uNightMix));
    deepCol = mix(deepCol, nightDeep, smoothstep(0.45, 1.0, uNightMix));

    vec3 reflectCol = mix(dayReflect, sunsetReflect, smoothstep(0.0, 0.55, uNightMix));
    reflectCol = mix(reflectCol, nightReflect, smoothstep(0.45, 1.0, uNightMix));

    vec3 col = mix(deepCol, reflectCol, clamp(fresnel * 0.85 + 0.12, 0.0, 1.0));

    vec3 lightDir = normalize(mix(
      vec3(0.45, 0.42, -0.78),
      vec3(-0.35, 0.44, -0.82),
      smoothstep(0.45, 0.9, uNightMix)
    ));
    vec3 halfVec = normalize(lightDir + viewDir);
    float specBase = clamp(dot(normal, halfVec), 0.0001, 1.0);
    float spec = pow(specBase, 90.0);
    vec3 specCol = mix(vec3(1.0, 0.92, 0.70), vec3(0.82, 0.90, 1.0), smoothstep(0.45, 0.9, uNightMix));
    col += specCol * spec * 1.15;

    float wakeFoam = smoothstep(0.14, 0.3, abs(boatRipple)) * exp(-dBoat * 0.18) * 0.65;
    col = mix(col, vec3(0.95, 0.97, 1.0), clamp(wakeFoam + shoreFoam, 0.0, 0.6));

    float dist = clamp(length(xz) / 96.0, 0.0001, 1.0);
    col = mix(col, reflectCol * 0.88, clamp(pow(dist, 1.6), 0.0, 0.92));

    gl_FragColor = vec4(col, 1.0);
  }
`;
