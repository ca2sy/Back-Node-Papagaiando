import rateLimit from "express-rate-limit";

const MINUTO = 60 * 1000;

export const loginLimiter = rateLimit({
  windowMs: 15 * MINUTO,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    errorCode: "TOO_MANY_REQUESTS",
    message: "Muitas tentativas de login. Tente novamente em alguns minutos.",
  },
});

export const senhaLimiter = rateLimit({
  windowMs: 15 * MINUTO,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    errorCode: "TOO_MANY_REQUESTS",
    message: "Muitas tentativas. Tente novamente em alguns minutos.",
  },
});

export const cadastroLimiter = rateLimit({
  windowMs: 60 * MINUTO,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    errorCode: "TOO_MANY_REQUESTS",
    message: "Muitas tentativas de cadastro. Tente novamente mais tarde.",
  },
});
