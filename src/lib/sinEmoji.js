// Quita los emojis del principio de un título («🎣 Pesca un número» → «Pesca un
// número»): donde ya hay un dibujo o un icono, sobran.
export const sinEmoji = s => String(s ?? '').replace(/^(?:\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|\u{20E3}|\s)+/u, '')
