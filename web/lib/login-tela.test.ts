import { describe, expect, it } from 'vitest';
import { erroDaVolta, mascararEmail, saudacaoDoMomento, textoDoErro } from './login-tela';

/** Hora de Brasília (UTC-3, sem horário de verão) num dia qualquer. */
const brt = (h: number, m = 0) => new Date(Date.UTC(2026, 9, 12, h + 3, m));

describe('saudacaoDoMomento', () => {
  it('bom dia das 5h ao meio-dia', () => {
    expect(saudacaoDoMomento(brt(5))).toBe('Good morning');
    expect(saudacaoDoMomento(brt(11, 59))).toBe('Good morning');
  });
  it('boa tarde do meio-dia às 18h', () => {
    expect(saudacaoDoMomento(brt(12))).toBe('Good afternoon');
    expect(saudacaoDoMomento(brt(17, 59))).toBe('Good afternoon');
  });
  it('boa noite das 18h às 5h, inclusive de madrugada', () => {
    expect(saudacaoDoMomento(brt(18))).toBe('Good evening');
    expect(saudacaoDoMomento(brt(23, 30))).toBe('Good evening');
    expect(saudacaoDoMomento(brt(2))).toBe('Good evening');
    expect(saudacaoDoMomento(brt(4, 59))).toBe('Good evening');
  });
  it('usa o horário de Brasília, não o do servidor', () => {
    // 14h em UTC são 11h em Brasília.
    expect(saudacaoDoMomento(new Date(Date.UTC(2026, 9, 12, 14, 0)))).toBe('Good morning');
  });
});

describe('textoDoErro', () => {
  it('começa com maiúscula e termina com ponto', () => {
    expect(textoDoErro('incorrect username or password')).toBe('Incorrect username or password.');
  });
  it('não duplica a pontuação que já existe', () => {
    expect(textoDoErro('Corpo inválido.')).toBe('Corpo inválido.');
  });
  it('sem mensagem do servidor, explica o que fazer', () => {
    expect(textoDoErro(undefined)).toBe('Could not sign in. Please try again.');
    expect(textoDoErro('   ')).toBe('Could not sign in. Please try again.');
  });
});

describe('mascararEmail', () => {
  it('mostra o começo e o domínio', () => {
    expect(mascararEmail('nome.sobrenome@gmail.com')).toBe('no••••••••••••@gmail.com');
    expect(mascararEmail('ab@x.com')).toBe('a•@x.com');
  });
});

describe('erroDaVolta', () => {
  it('explica cada volta do Google que não abriu sessão', () => {
    expect(erroDaVolta('google_cancelado')).toMatch(/cancelled/);
    expect(erroDaVolta('google_sem_acesso')).toMatch(/does not have access/);
    expect(erroDaVolta('google_falhou')).toMatch(/try again/);
    expect(erroDaVolta('google_indisponivel')).toMatch(/not configured/);
  });
  it('código desconhecido ou ausente não mostra nada', () => {
    expect(erroDaVolta(undefined)).toBeNull();
    expect(erroDaVolta('<script>')).toBeNull();
  });
});
