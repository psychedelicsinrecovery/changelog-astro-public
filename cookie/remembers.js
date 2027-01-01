/*
 * What this record of changes remembers: the one list of everything its pages keep on a visitor's device, by its real
 * name in the browser's storage, and every word on the card the cookie in the corner opens. The pattern and its two
 * rules: my-template patterns/the-cookie/README.md (1.1).
 *
 * These pages load the welcome kit from the entry portal (psychedelicsinrecovery.github.io/arrival/, 1.7) and share its storage, so the
 * items and the answer are the portal's, word for word (its cookie/remembers.js, 13 December 2026). Nothing in this
 * repository touches the browser's storage itself: `writers` is empty, and
 *   python3 -I scripts/check-remembers.py .
 * must still print ok. The card's other languages were written with an AI's help and are not yet read by someone who
 * speaks each as their own, like the kit's own words.
 */
window.REMEMBERS = {
  prefix: "pir-",
  address: "psychedelicsinrecovery.github.io",
  languages: [
    "en",
    "de",
    "es",
    "fr",
    "pt"
  ],
  base: "en",
  items: [
    {
      key: "pir-arrival",
      shown: false,
      name: "Your light and motion",
      text: "The light, motion and contrast you chose, reading mode and the size of the words, and which of this address's welcomes you have seen, so each page arrives the way you left it."
    },
    {
      key: "pir-arrival:visits",
      shown: false,
      name: "Your last visit",
      text: "When pages here were last opened on this device, and what was new then, so the header can show what is new since."
    },
    {
      key: "pir-arrival:langnote:*",
      store: "session",
      shown: false,
      name: "A note already given",
      text: "That this visit has been told once that a page's own words are not translated yet. Kept in this tab only, until it closes."
    },
    {
      key: "pir-theme",
      name: "Light or dark, for the desks",
      text: "The same light as above, in the one word the desks read, “dark” or “light”, so a desk opens in the light you chose here.",
      shown: true
    }
  ],
  answer: {
    key: "pir-arrival:remember",
    shown: true,
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, the site keeps nothing else."
  },
  beside: [
    {
      title: "Shared with the entry portal",
      lead: "This record of changes and the entry portal at this address wear the same welcome kit, so the items above are kept by the portal's pages too, and they follow the same answer: asking here is asking there. Their welcomes are kept apart: seeing one never hides the other."
    },
    {
      title: "Other pages at this address",
      lead: "The portal's own card lists the other pages at this address, and what they keep."
    }
  ],
  writers: {},
  loadsFrom: [
    {
      host: "fonts.googleapis.com",
      what: "the stylesheet for the typefaces"
    },
    {
      host: "fonts.gstatic.com",
      what: "the typeface files"
    },
    {
      host: "cdn.jsdelivr.net",
      what: "the icon set (Phosphor)"
    },
    {
      host: "github.com",
      what: "the pictures of the people who made changes"
    },
    {
      host: "avatars.githubusercontent.com",
      what: "the same pictures: GitHub sends the browser here for them"
    },
    {
      host: "img.shields.io",
      what: "the small badges at the top of some write-ups (made by shields.io)"
    }
  ],
  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "Everything this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Only files come from the addresses above. Your browser asks them for the files as it would for any page, so they can see that a page asked. Nothing else is sent: there are no trackers, no analytics and no forms, and no cookies are set. The cookie in the corner is a drawing.",
    ask: "Ask this site not to remember",
    asked: "Done. The site has cleared everything above, and from now on it keeps only your answer. Every visit starts in the site's own light, and its welcome is offered once a visit.",
    standing: "This site has been asked not to remember. It keeps only your answer.",
    undo: "Let this site remember again",
    undone: "The site remembers again: your light and motion as they stand now.",
    signal: "This browser sends the Global Privacy Control signal. The site takes that as the same answer: it has cleared everything above and keeps nothing, not even the answer. Every visit starts in the site's own light, and its welcome is offered once a visit."
  },
  i18n: {
    de: {
      words: {
        label: "Was diese Seite sich merkt",
        title: "Was diese Seite sich merkt",
        lead: "Alles, was diese Seite aufbewahrt, liegt auf diesem Gerät, im eigenen Speicher dieses Browsers, unter den Namen unten. Sonst gibt es nichts.",
        sent: "Von den Adressen oben kommen nur Dateien. Dein Browser fragt sie danach wie bei jeder Seite, sie können also sehen, dass eine Seite gefragt hat. Sonst wird nichts gesendet: keine Tracker, keine Statistik, keine Formulare, und es wird kein Cookie gesetzt. Der Keks in der Ecke ist eine Zeichnung.",
        ask: "Diese Seite bitten, sich nichts zu merken",
        asked: "Erledigt. Die Seite hat alles oben gelöscht und bewahrt von jetzt an nur deine Antwort auf. Jeder Besuch beginnt im eigenen Licht der Seite, und ihre Begrüßung wird einmal pro Besuch angeboten.",
        standing: "Diese Seite wurde gebeten, sich nichts zu merken. Sie bewahrt nur deine Antwort auf.",
        undo: "Diese Seite wieder merken lassen",
        undone: "Die Seite merkt sich wieder etwas: dein Licht und deine Bewegung, so wie sie jetzt sind.",
        signal: "Dieser Browser sendet das Signal Global Privacy Control. Die Seite nimmt es als dieselbe Antwort: Sie hat alles oben gelöscht und bewahrt nichts auf, nicht einmal die Antwort. Jeder Besuch beginnt im eigenen Licht der Seite, und ihre Begrüßung wird einmal pro Besuch angeboten."
      },
      items: {
        "pir-arrival": {
          name: "Dein Licht und deine Bewegung",
          text: "Das Licht, die Bewegung und der Kontrast, die du gewählt hast, der Lesemodus und die Schriftgröße, und welche Begrüßungen dieser Adresse du schon gesehen hast, damit jede Seite so ankommt, wie du sie verlassen hast."
        },
        "pir-arrival:visits": {
          name: "Dein letzter Besuch",
          text: "Wann Seiten von hier zuletzt auf diesem Gerät geöffnet wurden und was damals neu war, damit die Kopfzeile zeigen kann, was seitdem neu ist."
        },
        "pir-arrival:langnote:*": {
          name: "Ein schon gegebener Hinweis",
          text: "Dass dieser Besuch einmal darauf hingewiesen wurde, dass der eigene Text einer Seite noch nicht übersetzt ist. Nur in diesem Tab gespeichert, bis er geschlossen wird."
        },
        "pir-theme": {
          name: "Hell oder dunkel, für die Schreibtische",
          text: "Dasselbe Licht wie oben, in dem einen Wort, das die Schreibtische lesen, „dark“ oder „light“, damit ein Schreibtisch in dem Licht öffnet, das du hier gewählt hast."
        },
        "pir-arrival:remember": {
          name: "Deine Antwort",
          text: "Nur gespeichert, wenn du diese Seite bittest, sich nichts zu merken: das eine Wort „no“ (englisch für nein). Solange es da ist, bewahrt die Seite nichts anderes auf."
        }
      },
      loadsFrom: {
        "fonts.googleapis.com": "das Stylesheet für die Schriften",
        "fonts.gstatic.com": "die Schriftdateien",
        "cdn.jsdelivr.net": "der Symbolsatz (Phosphor)",
        "github.com": "die Bilder der Menschen, die Änderungen gemacht haben",
        "avatars.githubusercontent.com": "dieselben Bilder: GitHub schickt den Browser dafür hierher",
        "img.shields.io": "die kleinen Abzeichen oben auf manchen Texten (von shields.io)"
      },
      beside: [
        {
          title: "Geteilt mit dem Eingangsportal",
          lead: "Dieses Verzeichnis der Änderungen und das Eingangsportal an dieser Adresse tragen dasselbe Begrüßungs-Kit, die Seiten des Portals bewahren also auch das oben Genannte auf und folgen derselben Antwort: hier zu fragen heißt dort zu fragen. Ihre Begrüßungen werden getrennt gehalten: Die eine zu sehen, verbirgt nie die andere."
        },
        {
          title: "Andere Seiten an dieser Adresse",
          lead: "Die Karte des Portals selbst nennt die anderen Seiten an dieser Adresse und was sie aufbewahren."
        }
      ]
    },
    es: {
      words: {
        label: "Lo que este sitio recuerda",
        title: "Lo que este sitio recuerda",
        lead: "Todo lo que este sitio guarda se guarda en este dispositivo, en el almacenamiento propio de este navegador, con los nombres de abajo. No hay nada más.",
        sent: "De las direcciones de arriba solo llegan archivos. Tu navegador se los pide como lo haría con cualquier página, así que pueden ver que una página los pidió. No se envía nada más: no hay rastreadores, ni analítica, ni formularios, y no se guarda ninguna cookie. La galleta del rincón es un dibujo.",
        ask: "Pedir a este sitio que no recuerde",
        asked: "Hecho. El sitio ha borrado todo lo de arriba y, desde ahora, solo guarda tu respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita.",
        standing: "Se ha pedido a este sitio que no recuerde. Solo guarda tu respuesta.",
        undo: "Dejar que este sitio vuelva a recordar",
        undone: "El sitio vuelve a recordar: tu luz y tu movimiento tal como están ahora.",
        signal: "Este navegador envía la señal Global Privacy Control. El sitio la toma como la misma respuesta: ha borrado todo lo de arriba y no guarda nada, ni siquiera la respuesta. Cada visita empieza con la luz propia del sitio, y su bienvenida se ofrece una vez por visita."
      },
      items: {
        "pir-arrival": {
          name: "Tu luz y tu movimiento",
          text: "La luz, el movimiento y el contraste que elegiste, el modo de lectura y el tamaño de las letras, y cuáles de las bienvenidas de esta dirección ya viste, para que cada página llegue como la dejaste."
        },
        "pir-arrival:visits": {
          name: "Tu última visita",
          text: "Cuándo se abrieron por última vez páginas de aquí en este dispositivo, y qué era nuevo entonces, para que el encabezado muestre lo que es nuevo desde entonces."
        },
        "pir-arrival:langnote:*": {
          name: "Un aviso ya dado",
          text: "Que en esta visita ya se avisó una vez de que el texto propio de una página aún no está traducido. Se guarda solo en esta pestaña, hasta que se cierre."
        },
        "pir-theme": {
          name: "Claro u oscuro, para los escritorios",
          text: "La misma luz de arriba, en la única palabra que leen los escritorios, “dark” o “light”, para que un escritorio se abra con la luz que elegiste aquí."
        },
        "pir-arrival:remember": {
          name: "Tu respuesta",
          text: "Se guarda solo si pides a este sitio que no recuerde: la única palabra “no”. Mientras esté ahí, el sitio no guarda nada más."
        }
      },
      loadsFrom: {
        "fonts.googleapis.com": "la hoja de estilo de las tipografías",
        "fonts.gstatic.com": "los archivos de las tipografías",
        "cdn.jsdelivr.net": "el juego de íconos (Phosphor)",
        "github.com": "las fotos de las personas que hicieron cambios",
        "avatars.githubusercontent.com": "las mismas fotos: GitHub envía al navegador aquí por ellas",
        "img.shields.io": "las pequeñas insignias al principio de algunos escritos (hechas por shields.io)"
      },
      beside: [
        {
          title: "Compartido con el portal de entrada",
          lead: "Este registro de cambios y el portal de entrada de esta dirección usan el mismo kit de bienvenida, así que las páginas del portal también guardan lo de arriba, y siguen la misma respuesta: pedirlo aquí es pedirlo allí. Sus bienvenidas se guardan por separado: ver una nunca oculta la otra."
        },
        {
          title: "Otras páginas de esta dirección",
          lead: "La tarjeta del propio portal enumera las otras páginas de esta dirección y lo que guardan."
        }
      ]
    },
    fr: {
      words: {
        label: "Ce que ce site retient",
        title: "Ce que ce site retient",
        lead: "Tout ce que ce site garde est gardé sur cet appareil, dans le stockage propre à ce navigateur, sous les noms ci-dessous. Il n'y a rien d'autre.",
        sent: "Des adresses ci-dessus ne viennent que des fichiers. Votre navigateur les leur demande comme pour n'importe quelle page, elles peuvent donc voir qu'une page les a demandés. Rien d'autre n'est envoyé : ni traceurs, ni statistiques, ni formulaires, et aucun cookie n'est déposé. Le cookie dans le coin est un dessin.",
        ask: "Demander à ce site de ne rien retenir",
        asked: "C'est fait. Le site a effacé tout ce qui est ci-dessus et, désormais, ne garde que votre réponse. Chaque visite commence dans la lumière propre au site, et son accueil est proposé une fois par visite.",
        standing: "On a demandé à ce site de ne rien retenir. Il ne garde que votre réponse.",
        undo: "Laisser ce site retenir à nouveau",
        undone: "Le site retient à nouveau : votre lumière et votre mouvement tels qu'ils sont maintenant.",
        signal: "Ce navigateur envoie le signal Global Privacy Control. Le site le prend comme la même réponse : il a effacé tout ce qui est ci-dessus et ne garde rien, pas même la réponse. Chaque visite commence dans la lumière propre au site, et son accueil est proposé une fois par visite."
      },
      items: {
        "pir-arrival": {
          name: "Votre lumière et votre mouvement",
          text: "La lumière, le mouvement et le contraste que vous avez choisis, le mode lecture et la taille du texte, et les accueils de cette adresse que vous avez déjà vus, pour que chaque page arrive comme vous l'avez laissée."
        },
        "pir-arrival:visits": {
          name: "Votre dernière visite",
          text: "Quand des pages d'ici ont été ouvertes pour la dernière fois sur cet appareil, et ce qui était nouveau alors, pour que l'en-tête montre ce qui est nouveau depuis."
        },
        "pir-arrival:langnote:*": {
          name: "Une note déjà donnée",
          text: "Que cette visite a déjà été prévenue une fois que le texte propre à une page n'est pas encore traduit. Gardé dans cet onglet seulement, jusqu'à sa fermeture."
        },
        "pir-theme": {
          name: "Clair ou sombre, pour les bureaux",
          text: "La même lumière que ci-dessus, dans le seul mot que lisent les bureaux, « dark » ou « light », pour qu'un bureau s'ouvre dans la lumière choisie ici."
        },
        "pir-arrival:remember": {
          name: "Votre réponse",
          text: "Gardée seulement si vous demandez à ce site de ne rien retenir : le seul mot « no » (non, en anglais). Tant qu'il est là, le site ne garde rien d'autre."
        }
      },
      loadsFrom: {
        "fonts.googleapis.com": "la feuille de style des polices",
        "fonts.gstatic.com": "les fichiers des polices",
        "cdn.jsdelivr.net": "le jeu d'icônes (Phosphor)",
        "github.com": "les photos des personnes qui ont fait des changements",
        "avatars.githubusercontent.com": "les mêmes photos : GitHub y renvoie le navigateur pour les chercher",
        "img.shields.io": "les petits badges en haut de certains textes (faits par shields.io)"
      },
      beside: [
        {
          title: "Partagé avec le portail d'entrée",
          lead: "Ce registre des changements et le portail d'entrée de cette adresse portent le même kit d'accueil, les pages du portail gardent donc aussi ce qui est ci-dessus, et suivent la même réponse : le demander ici, c'est le demander là-bas. Leurs accueils sont gardés à part : voir l'un ne cache jamais l'autre."
        },
        {
          title: "Autres pages à cette adresse",
          lead: "La carte du portail lui-même énumère les autres pages de cette adresse et ce qu'elles gardent."
        }
      ]
    },
    pt: {
      words: {
        label: "O que este site lembra",
        title: "O que este site lembra",
        lead: "Tudo o que este site guarda fica neste aparelho, no armazenamento do próprio navegador, com os nomes abaixo. Não há mais nada.",
        sent: "Das direções acima só vêm arquivos. O seu navegador os pede como faria com qualquer página, então elas podem ver que uma página pediu. Nada mais é enviado: não há rastreadores, nem análise, nem formulários, e nenhum cookie é gravado. O biscoito no canto é um desenho.",
        ask: "Pedir a este site que não lembre",
        asked: "Pronto. O site apagou tudo o que está acima e, de agora em diante, só guarda a sua resposta. Cada visita começa na luz própria do site, e as boas-vindas aparecem uma vez por visita.",
        standing: "Pediram a este site que não lembre. Ele só guarda a sua resposta.",
        undo: "Deixar este site lembrar de novo",
        undone: "O site lembra de novo: a sua luz e o seu movimento como estão agora.",
        signal: "Este navegador envia o sinal Global Privacy Control. O site o entende como a mesma resposta: apagou tudo o que está acima e não guarda nada, nem a resposta. Cada visita começa na luz própria do site, e as boas-vindas aparecem uma vez por visita."
      },
      items: {
        "pir-arrival": {
          name: "A sua luz e o seu movimento",
          text: "A luz, o movimento e o contraste que você escolheu, o modo de leitura e o tamanho das letras, e quais boas-vindas deste endereço você já viu, para que cada página chegue como você a deixou."
        },
        "pir-arrival:visits": {
          name: "A sua última visita",
          text: "Quando as páginas daqui foram abertas pela última vez neste aparelho, e o que era novo então, para que o cabeçalho mostre o que há de novo desde aquela vez."
        },
        "pir-arrival:langnote:*": {
          name: "Um aviso já dado",
          text: "Que nesta visita já se avisou uma vez que o texto próprio de uma página ainda não está traduzido. Fica só nesta aba, até ela ser fechada."
        },
        "pir-theme": {
          name: "Claro ou escuro, para as mesas",
          text: "A mesma luz de cima, na única palavra que as mesas leem, “dark” ou “light”, para que uma mesa abra na luz que você escolheu aqui."
        },
        "pir-arrival:remember": {
          name: "A sua resposta",
          text: "Guardada só se você pedir a este site que não lembre: a única palavra “no” (não, em inglês). Enquanto ela estiver ali, o site não guarda mais nada."
        }
      },
      loadsFrom: {
        "fonts.googleapis.com": "a folha de estilo das fontes",
        "fonts.gstatic.com": "os arquivos das fontes",
        "cdn.jsdelivr.net": "o conjunto de ícones (Phosphor)",
        "github.com": "as fotos das pessoas que fizeram mudanças",
        "avatars.githubusercontent.com": "as mesmas fotos: o GitHub manda o navegador buscá-las aqui",
        "img.shields.io": "os pequenos selos no topo de alguns textos (feitos pelo shields.io)"
      },
      beside: [
        {
          title: "Compartilhado com o portal de entrada",
          lead: "Este registro de mudanças e o portal de entrada deste endereço usam o mesmo kit de boas-vindas, então as páginas do portal também guardam o que está acima, e seguem a mesma resposta: pedir aqui é pedir lá. As boas-vindas de cada um ficam separadas: ver uma nunca esconde a outra."
        },
        {
          title: "Outras páginas deste endereço",
          lead: "O cartão do próprio portal lista as outras páginas deste endereço e o que elas guardam."
        }
      ]
    }
  }
};
