
import { GoogleGenAI, Type, Modality } from "@google/genai";
import * as htmlToImage from 'html-to-image';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Cache global para evitar re-geração de áudio idêntico
const audioCache = new Map<string, AudioBuffer>();
let audioContext: AudioContext | null = null;

export const generateReflection = async (chapterId: number, content: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Você é um mestre taoísta. Analise o Capítulo ${chapterId}: "${content}". Escreva um "Entendimento e Reflexão" profundo (300-500 palavras) conectando ao dia a dia moderno.`,
  });
  return response.text;
};

export const generateOracleImage = async (quote: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: `A serene, high-quality zen oriental art. Misty mountains, calm water, pastel dawn colors. Minimalist and ethereal. Soft lighting, high contrast for text overlay.` }]
    },
    config: { imageConfig: { aspectRatio: "1:1" } }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  return null;
};

export const generateTaoAdvice = async (userProblem: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Como Lao-Tsé, aconselhe: "${userProblem}". Use a sabedoria do Tao em 2-3 parágrafos profundos.`,
  });
  return response.text;
};

export const speakWithGemini = async (text: string) => {
  if (!audioContext) audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  const cacheKey = text.substring(0, 150);
  if (audioCache.has(cacheKey)) {
    playFromBuffer(audioCache.get(cacheKey)!);
    return true;
  }

  try {
    // Prompt simplificado para reduzir latência de processamento
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Calmo: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioBuffer = await decodeAudioData(decodeBase64(base64Audio), audioContext);
      audioCache.set(cacheKey, audioBuffer);
      playFromBuffer(audioBuffer);
      return true;
    }
  } catch (err) {
    console.error("Erro no TTS", err);
  }
  return false;
};

async function playFromBuffer(buffer: AudioBuffer) {
  if (!audioContext) return;
  if (audioContext.state === 'suspended') await audioContext.resume();
  const source = audioContext.createBufferSource();
  source.buffer = buffer;
  source.connect(audioContext.destination);
  source.start();
}

function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;
  return buffer;
}

export const downloadElementAsImage = async (elementId: string, fileName: string) => {
  const node = document.getElementById(elementId);
  if (!node) return false;
  try {
    // Forçar reflow para garantir que tudo esteja visível
    const dataUrl = await htmlToImage.toPng(node, {
      quality: 1,
      pixelRatio: 3, // Alta resolução
      backgroundColor: '#FDFBF7'
    });
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
    return true;
  } catch (error) {
    console.error('Erro no download', error);
    return false;
  }
};

export const shareContent = async (title: string, text: string) => {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: window.location.href });
      return true;
    } catch (e) {}
  }
  await navigator.clipboard.writeText(`${title}\n\n${text}`);
  alert('Conteúdo copiado com sucesso!');
  return true;
};
