import { createLiveBroadcast } from './create-broadcast.js';

const description = `¡Bienvenidas y bienvenidos a nuestra actividad especial de Mujeres de Gracia! En esta tarde tan especial bajo el lema «Bendecidas para bendecir», nos acompaña la pastora y misionera Carlota Verdura Weatherford con una enseñanza práctica, bíblica y profundamente edificante: «Límites sanos: Porque poner límites también es un acto de amor».

A menudo creemos erróneamente que amar al prójimo o servir a Dios significa decir que «sí» a todo, descuidando nuestro corazón, nuestra salud emocional o nuestras prioridades familiares. En esta conferencia especial organizada junto a UMBE (Unión de Mujeres Bautistas de España) en la Iglesia Evangélica Bautista Dios de Gracia (Sanlúcar de Barrameda, Cádiz), aprenderemos desde la sabiduría de la Palabra de Dios cómo establecer límites saludables con gracia, firmeza y amor genuino.

📖 **Texto Lema de Mujeres de Gracia:**
Proverbios 31:30
«Engañosa es la gracia, y vana la hermosura; la mujer que teme a Jehová, ésa será alabada.»

💡 **En esta enseñanza especial abordaremos:**
1. Qué son los límites sanos desde una perspectiva bíblica y cristiana.
2. Por qué establecer límites no es egoísmo, sino un verdadero acto de amor hacia los demás y hacia una misma.
3. Cómo cuidar el corazón y servir con gozo sin caer en el desgaste emocional ni en la culpa.
4. Claves prácticas para vivir como mujeres bendecidas para bendecir en el hogar, la iglesia y la sociedad.

👩 **Ponente Invitada:**
Pastora y misionera Carlota Verdura Weatherford
Organiza: Ministerio Mujeres de Gracia (IDG) y UMBE

📍 **Lugar de la Actividad:**
Iglesia Evangélica Bautista Dios de Gracia
Avda. La Marina S/N (al lado de Lámparas Andi) — Sanlúcar de Barrameda, Cádiz.

*Nota:* Emisión en directo de la Actividad Especial de Mujeres — Sábado 5 de diciembre de 2026.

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
limites sanos enseñanza cristiana, porque poner limites tambien es un acto de amor, carlota verdura weatherford predica, mujeres de gracia proverbios 31 30, bendecidas para bendecir mujeres cristianas, umbe union de mujeres bautistas de espana, iglesia evangelica bautista dios de gracia sanlucar de barrameda, conferencia de mujeres cristianas cadiz, como poner limites sanos segun la biblia, salud emocional cristiana para mujeres, ministerio de mujeres iglesia dios de gracia, relaciones sanas biblia, predicas para mujeres cristianas en vivo, eventos cristianos sanlucar de barrameda, crecimiento espiritual femenino

#MujeresDeGracia #LimitesSanos #BendecidasParaBendecir #CarlotaVerduraWeatherford #UMBE #IglesiaDiosDeGracia #Proverbios31 #ConferenciaDeMujeres #SanlucarDeBarrameda #CadizCristiana #SaludEmocionalCristiana #RelacionesSanas #MujerCristiana #PalabraDeDios #EnseñanzaBiblica #CultoEnVivo #IglesiaBautista #AmorConLimites #CrecimientoEspiritual #VidaCristiana`;

const tags = [
  "limites sanos",
  "poner limites es un acto de amor",
  "carlota verdura weatherford",
  "mujeres de gracia",
  "bendecidas para bendecir",
  "umbe",
  "iglesia dios de gracia",
  "sanlucar de barrameda",
  "conferencia mujeres cristianas",
  "proverbios 31 30",
  "salud emocional cristiana",
  "enseñanza biblica mujeres"
];

export async function scheduleMujeresLimitesSanos(thumbnailPath) {
  try {
    // Programamos 2 minutos hacia adelante desde ahora para evitar rechazo por fecha en el pasado
    const startTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();
    const res = await createLiveBroadcast({
      title: "LÍMITES SANOS | Pastora Carlota Verdura Weatherford • Mujeres de Gracia (UMBE)",
      description: description,
      thumbnailPath: thumbnailPath,
      tags: tags,
      privacyStatus: 'public',
      scheduledStartTime: startTime
    });
    console.log('✅ Emisión de Mujeres de Gracia: LÍMITES SANOS creada con éxito en YouTube.');
    return res;
  } catch (error) {
    console.error("Error al programar la emisión:", error);
    throw error;
  }
}

if (process.argv[1].endsWith('schedule-saturday-mujeres-limites-sanos.js')) {
  const thumb = process.argv[2] || '';
  scheduleMujeresLimitesSanos(thumb);
}
