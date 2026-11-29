import { createLiveBroadcast } from './create-broadcast.js';

const description = `Continuamos con gozo nuestra serie de ADVIENTO 2026 en la Iglesia Dios de Gracia con un mensaje transformador y lleno de fe: «EL ADVIENTO DE LA ESPERANZA». El Adviento no es simplemente un recuerdo histórico del nacimiento de un bebé en Belén, sino la gloriosa celebración de la esperanza que irrumpió en la historia humana por medio de Cristo y la viva expectativa de su glorioso regreso.

En esta inspiradora predicación, Hugo Bertolot expone el pasaje de Lucas 2:25-32 a través del testimonio del anciano Simeón, quien esperó con paciencia el consuelo de Israel hasta que sus propios ojos contemplaron la salvación de Dios. Descubre la gran verdad central: la esperanza cristiana jamás está fundamentada en las circunstancias cambiantes de este mundo, en gobiernos, economías o logros humanos pasajeros, sino en la persona inmutable de Jesucristo. ¡Cristo vino, Cristo está con nosotros y Cristo volverá!

📖 **Pasaje Bíblico Principal:**
Lucas 2:25-32
«Y he aquí había en Jerusalén un hombre llamado Simeón, y este hombre, justo y piadoso, esperaba la consolación de Israel; y el Espíritu Santo estaba sobre él... Y le tomó en sus brazos, y bendijo a Dios, diciendo: Ahora, Señor, despides a tu siervo en paz, conforme a tu palabra; porque han visto mis ojos tu salvación, la cual has preparado en presencia de todos los pueblos; luz para revelación de los gentiles, y gloria de tu pueblo Israel.»

📖 **Otros Pasajes Clave:**
• Isaías 9:2, 6-7 (La profecía del Mesías)
• Tito 2:11-13 (La gracia que nos enseña y la bendita esperanza)
• Apocalipsis 22:12-20 («Sí, vengo pronto. Amén; sí, ven, Señor Jesús»)
• Romanos 15:4 / Romanos 12:12 (Constantes en la esperanza)
• Hebreos 10:23 («Mantengamos firme la esperanza que profesamos, porque fiel es el que hizo la promesa»)

💡 **Desarrollo del Sermón y Puntos Clave:**

1. La Esperanza fue prometida (Isaías 9:6-7, Gálatas 4:4):
Dios no se olvida de lo que promete. Entre la profecía y el cumplimiento pasaron siglos, pero cuando llegó el cumplimiento del tiempo, Dios envió a su Hijo. La esperanza nace de la fidelidad eterna de la Palabra de Dios.

2. La Esperanza se manifestó en Jesucristo (Lucas 2:25-32):
Simeón no vio simplemente a un niño; contempló la salvación de Dios. Jesús es la respuesta divina a la mayor necesidad del ser humano: el perdón de pecados y la luz de salvación para todas las naciones sin distinción.

3. La Esperanza transforma nuestra manera de vivir (Tito 2:11-13):
La verdadera esperanza no es un optimismo ciego o pasajero; es un ancla que nos capacita para vivir de manera sensata, justa y piadosa hoy, produciendo perseverancia en medio de las pruebas y paciencia en la oración (Romanos 12:12).

4. La Esperanza nos señala el regreso de Cristo (Apocalipsis 22:20):
La primera venida estuvo marcada por la humildad del pesebre; la segunda venida estará marcada por la gloria del Rey de reyes y Señor de señores. La muerte, el dolor y la injusticia no tendrán la última palabra: ¡Jesucristo tiene la última palabra!

✨ **Conclusión:** Que en este tiempo de Adviento no seamos simples espectadores de una festividad religiosa, sino testigos vivos de la esperanza eterna que hemos encontrado en Jesús.

*Nota:* Esta emisión corresponde al Culto Dominical y Predicación de la Palabra en la Iglesia Dios de Gracia.

---

⏰ **Horarios de Reunión:**
• Domingos 11:30 (Culto Dominical)
• Miércoles 19:30 (Casa de Vida - Consultar por teléfono)
• Últimos viernes de mes: Vigilia (21:00 a 0:00)

📱 **Atención y Contacto:**
WhatsApp: (+34) 644 50 57 04 / 655 78 42 21
Email: contacto@iebdiosdegracia.com

🌐 **Nuestras Redes Sociales:**
• YouTube: https://www.youtube.com/@idg_live
• Facebook: https://www.facebook.com/iebdiosdegracia/
• Instagram: https://www.instagram.com/diosdegracia/

---

**Búsquedas Relacionadas:**
el adviento de la esperanza, serie adviento 2026 idg, hugo bertolot predicador, lucas 2 25 32 simeon explicacion, mis ojos han visto tu salvacion reflexion, cristo vino esta con nosotros y volvera, la esperanza cristiana segun la biblia, sermones expositivos de adviento, culto domingo en vivo iglesia dios de gracia, predicas cristianas sevilla, luz para revelacion de los gentiles, apocalipsis 22 20 ven senor jesus, tito 2 11 13 la bendita esperanza, esperanza y gozo en cristo, predicas completas domingo idg

#IglesiaDiosDeGracia #Adviento2026 #LaEsperanza #HugoBertolot #Lucas2 #Simeon #ElAdvientoDeLaEsperanza #CultoEnVivo #PredicacionCristiana #EsperanzaEnCristo #TiempoDeAdviento #PalabraDeDios #ComunidadDeFe #SevillaCristiana #IglesiaEvangelica #CristoViene #SalvacionEnJesus #VidaCristiana #CrecimientoEspiritual #SermonCristiano`;

const tags = [
  "serie adviento 2026",
  "la esperanza",
  "el adviento de la esperanza",
  "hugo bertolot",
  "lucas 2 25 32",
  "mis ojos han visto tu salvacion",
  "iglesia dios de gracia",
  "culto domingo idg",
  "predicacion cristiana",
  "adviento sevilla"
];

export async function scheduleAdventEsperanza(thumbnailPath) {
  try {
    const res = await createLiveBroadcast({
      title: "SERIE ADVIENTO 2026: LA ESPERANZA - Lucas 2:25-32 | Hugo Bertolot",
      description: description,
      thumbnailPath: thumbnailPath,
      tags: tags,
      privacyStatus: 'public',
      scheduledStartTime: '2026-11-29T10:45:00.000Z' // Domingo 29 de noviembre a las 11:45 AM local (CET / UTC+1)
    });
    console.log('✅ Emisión de Adviento: LA ESPERANZA programada con éxito en YouTube.');
    return res;
  } catch (error) {
    console.error("Error al programar la emisión:", error);
    throw error;
  }
}

if (process.argv[1].endsWith('schedule-sunday-hugo-adviento-esperanza.js')) {
  const thumb = process.argv[2] || '';
  scheduleAdventEsperanza(thumb);
}
