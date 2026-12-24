// Las cuentas del mes de una partida de Spicy, para el marcador y «Mi dinero».
import { escala, rentaMensualActivo } from './spicyEngine'

export function resumenMes(p) {
  const vivos = p.activos.filter(a => a.estado === 'vivo')
  const prestamos = (p.prestamos ?? []).reduce((a, pr) => a + pr.cuotaMes, 0)
  const hipoteca = (p.hipoteca?.cuota ?? 0) / 12
  const extra = p.estudios?.mediaJornada ? escala(p, p.estudios.sueldoJornada ?? 7200) : 0
  const ingresos = p.ingresos / 12 + extra / 12 + (p.edad < 16 ? p.pagaAhorroMes : 0) + vivos.reduce((s, a) => s + rentaMensualActivo(a), 0)
  const gastos = [
    ['alquiler', p.alquilerAnual / 12],
    ['hipoteca', hipoteca],
    ['ayuda', p.gastoVivienda / 12],
    ['vida', p.gastoVida / 12],
    ['hijos', p.gastoHijos / 12],
    ['prestamos', prestamos],
  ].map(([id, v]) => [id, Math.round(v || 0)]).filter(([, v]) => v > 0)
  return {
    vivos, gastos, ingresos: Math.round(ingresos),
    neto: Math.round(ingresos - (p.gastos + p.alquilerAnual) / 12 - hipoteca - prestamos),
  }
}

// En números rojos serios (el mismo umbral con el que el motor quita bienestar).
export const enRojo = p => p.dinero < -escala(p, 3000)

// Cuánto se deja leer la nota de una decisión antes de seguir sola. Las largas
// (null) esperan a que se pulse «Seguir».
export const MS_POR_ANO = 220
export const msLectura = texto => (texto.length > 130 ? null : 2200 + texto.length * 45)
