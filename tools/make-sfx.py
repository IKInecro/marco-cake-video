import math, random, wave, struct, os

SR = 44100
OUT = "public/sfx/gen"
os.makedirs(OUT, exist_ok=True)

def save(name, samples):
    with wave.open(os.path.join(OUT, name), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s)) * 32000)) for s in samples))

def env(i, n, a=0.01, d=0.25):
    t = i / SR
    at = max(0.0001, a)
    if t < at:
        return t / at
    return math.exp(-(t - at) / max(0.001, d))

random.seed(7)

# whoosh: noise swept + lowpass-ish smoothing
n = int(0.38 * SR)
buf = [0.0]
for i in range(n):
    t = i / n
    noise = random.uniform(-1, 1)
    cutoff = 0.04 + 0.35 * min(1, t * 3)
    buf.append(buf[-1] * (1 - cutoff) + noise * cutoff)
save("whoosh.wav", [buf[i] * env(i, n, 0.08, 0.18) * 0.9 for i in range(n)])

# pop: fast sine drop
n = int(0.09 * SR)
save("pop.wav", [math.sin(2 * math.pi * (900 * i / n + 120) * i / SR) * env(i, n, 0.002, 0.03) * 0.8 for i in range(n)])

# glitch blip: square bursts
n = int(0.32 * SR)
out = []
for i in range(n):
    seg = int(i / (SR * 0.035))
    freq = [180, 640, 90, 1200, 300][seg % 5]
    s = 1 if math.sin(2 * math.pi * freq * i / SR) > 0 else -1
    out.append(s * 0.35 * (0.5 + 0.5 * math.sin(seg * 2.1)))
save("glitch.wav", out)

# tick: tiny high click
n = int(0.025 * SR)
save("tick.wav", [math.sin(2 * math.pi * 1800 * i / SR) * env(i, n, 0.001, 0.008) * 0.7 for i in range(n)])

# ding: two-tone bell
n = int(0.55 * SR)
out = []
for i in range(n):
    t = i / SR
    s = math.sin(2 * math.pi * 880 * t) + 0.6 * math.sin(2 * math.pi * 1320 * t)
    out.append(s * env(i, n, 0.004, 0.16) * 0.28)
save("ding.wav", out)

# swipe: quick noise with rising pitch feel
n = int(0.22 * SR)
buf = 0.0
out = []
for i in range(n):
    t = i / n
    buf = buf * (1 - (0.02 + 0.30 * (1 - t))) + random.uniform(-1, 1) * (0.02 + 0.30 * (1 - t))
    out.append(buf * env(i, n, 0.01, 0.08) * 1.1)
save("swipe.wav", out)

# thud: low sine drop
n = int(0.18 * SR)
out = []
for i in range(n):
    t = i / n
    out.append(math.sin(2 * math.pi * (150 - 80 * t) * i / SR) * env(i, n, 0.002, 0.06) * 0.9)
save("thud.wav", out)

print("ok")
