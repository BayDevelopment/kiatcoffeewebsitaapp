let audio: AudioContext | null = null;

// panggil saat tombol diklik, karena browser memblokir suara tanpa interaksi
export function unlockSound() {
    audio ??= new AudioContext();
    void audio.resume();
}

// "ckring": dua nada lonceng yang pendek
function kaching() {
    if (!audio) return;
    const ctx = audio;
    [1318, 2093].forEach((freq, i) => {
        const start = ctx.currentTime + i * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.3, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.6);
    });
}

export function announceOrder(total: number) {
    kaching();
    if (!("speechSynthesis" in window)) return;
    // tunggu "ckring" selesai baru bicara
    setTimeout(() => {
        const voice = new SpeechSynthesisUtterance(`Nominal pembelian anda sebesar ${total.toLocaleString("id-ID")} rupiah`);
        voice.lang = "id-ID";
        speechSynthesis.cancel();
        speechSynthesis.speak(voice);
    }, 600);
}