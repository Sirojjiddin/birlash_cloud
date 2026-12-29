import { Container, getContainer } from '@cloudflare/containers';

// Butun sayt bitta konteynerda ishlaydi: xonalar server xotirasida turadi.
export class Birlash extends Container {
  defaultPort = 3000;
  sleepAfter = '2h';
  constructor(ctx, env) {
    super(ctx, env);
    // Cloudflare'dagi o'zgaruvchi va sirlar (kalitlar) konteynerga uzatiladi
    this.envVars = { PORT: '3000', TRUST_PROXY: '1', MAX_MB: '90' };
    for (const [k, v] of Object.entries(env)) if (typeof v === 'string') this.envVars[k] = v;
  }
}

export default {
  async fetch(request, env) {
    try {
      return await getContainer(env.BIRLASH).fetch(request);
    } catch (e) {
      console.error('Konteyner xatosi:', e);
      return Response.json({ error: 'Server ishga tushmoqda, 1-2 daqiqadan keyin qayta urinib ko\'ring' }, { status: 503 });
    }
  },
};
