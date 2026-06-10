export const GERMAN_TEXTS = {
  sidebar: {
    home: 'Home',
    memory: 'Gedächtnis',
    focus: 'Fokus',
    speed: 'Speed',
    logic: 'Logik',
    math: 'Mathe',
    stats: 'Statistiken',
    quests: 'Quests',
    me: 'Profil',
    reward: 'Nächste Belohnung: 200XP',
    days: '14 Tage'
  },
  quickActions: {
    warmup: 'Morgen-Warmup',
    deepFocus: 'Tiefer Fokus',
    nightReview: 'Nacht-Review'
  },
  dashboard: {
    greeting: "Hey Alex! 👋",
    userLvl: "lvl 24",
    dailyVibe: "Dein Tages-Vibe",
    brainSharp1: "Dein Gehirn ist",
    brainSharp2: "heute super scharf! 🚀",
    startQuest: "Tages-Quest starten",
    brainScoreTitle: "Gehirn-Score",
    brainScoreSub: "Top 5% der Spieler diese Woche",
    powerUpTitle: "Leistung 📈",
    dailyGiftTitle: "Tägliches Geschenk",
    dailyGiftSub: "Du hast eine ungeöffnete Kiste!",
    openNow: "Jetzt öffnen",
    playGrowTitle: "Spielen & Wachsen 🕹️",
    exploreAll: "Alle entdecken",
    comingSoonTitle: "Zone",
    comingSoonSub: "Dieses Modul bekommt gerade etwas extra Liebe. Komm später wieder für ein innovatives Erlebnis!",
    backHome: "Zurück zur Home Base 🏠"
  },
  games: {
    neonShapes: "Neon Formen",
    zapMath: "Zap Mathe",
    flowState: "Flow State",
    ghostPaths: "Geisterpfade"
  },
  mathTab: {
    title: "Mathematik 🧮",
    levelCount: "50 Level",
    approximationLevelCount: "30 Level",
    gameTitle: "Target Digits",
    targetDigitsDesc: "Kombiniere die Zahlen auf dem Spielfeld, um die Zielzahl zu erreichen, bevor die Zeit abläuft.",
    approximationTitle: "Punkt-Schätzer",
    approximationDesc: "Schätze blitzschnell, wie viele Punkte du gesehen hast, bevor sie wieder verschwinden.",
    rushHourTitle: "Rush Hour",
    rushHourDesc: "Schiebe die Blöcke aus dem Weg, um das rote Auto zum Ausgang zu bringen.",
    selectLevelBtn: "Level auswählen"
  },
  approximation: {
    back: "Zurück",
    approximationTag: "Punkt-Schätzer",
    selectLevelTitle: "Level auswählen.",
    selectLevelDesc: "Trainiere dein Zahlengefühl. Punkte erscheinen nur kurz und du schätzt die Menge.",
    endlessTitle: "Endless Modus",
    endlessDesc: "Starte leicht. Jede richtige Antwort macht die nächste Runde schwerer. Ein Fehler setzt alles zurück.",
    tutorial: {
      title: "Willkommen beim Punkt-Schätzer 👇",
      tabs: [
         {
           icon: "👁️",
           title: "Kurz sehen",
           desc: "Ein Punktefeld erscheint nur für wenige Sekunden. Präge dir die Menge ein, ohne einzeln zu zählen."
         },
         {
           icon: "🔢",
           title: "Grob schätzen",
           desc: "Gib danach ein, wie viele Punkte ungefähr auf dem Feld waren. Je höher das Level, desto enger wird die Toleranz."
         },
         {
           icon: "⚡",
           title: "Mehr Chaos",
           desc: "Spätere Level bringen Cluster, Bewegung, Blinken, verschiedene Größen, Farben und Ablenkungspunkte dazu."
         }
      ],
      nextBtn: "Weiter",
      startBtn: "Verstanden, Los geht's!"
    },
    game: {
      level: "Level",
      dots: "Punkte",
      time: "Zeit",
      tolerance: "Toleranz",
      estimateTitle: "Wie viele Punkte waren es?",
      compareTitle: "Welche Seite hatte mehr Punkte?",
      estimatePlaceholder: "Deine Schätzung",
      submit: "Prüfen",
      left: "Links",
      right: "Rechts",
      replay: "Nochmal ansehen",
      restart: "Neustart",
      success: "Gutes Auge!",
      miss: "Knapp daneben",
      resultDesc: "Es waren {actual} Punkte. Deine Schätzung: {guess}.",
      compareResultDesc: "{side} hatte mehr Punkte.",
      acceptedRange: "Akzeptierter Bereich: {min} bis {max}",
      nextLevel: "Nächstes Level",
      nextRound: "Nächste Runde",
      streak: "Serie",
      best: "Bestwert",
      resetHint: "Ein Fehler setzt die Serie zurück.",
      backToMenu: "Zurück zum Menü"
    }
  },
  rushHour: {
    back: "Zurück",
    rushHourTag: "Rush Hour",
    selectLevelTitle: "Level auswählen.",
    selectLevelDesc: "Finde den Weg nach draußen. Trainiere deine Logik.",
    playLevelPrefix: "Spiele Level",
    tutorial: {
      title: "Willkommen zu Rush Hour 👇",
      tabs: [
         {
           icon: "🧠",
           title: "Logik & Planung",
           desc: "Dieses Spiel trainiert dein räumliches Vorstellungsvermögen und strategisches Denken. Perfekt, um komplexe Probleme Schritt für Schritt zu lösen!"
         },
         {
           icon: "🚗",
           title: "Das Ziel",
           desc: "Dein Ziel ist es, das rote Auto sicher zum Ausgang auf der rechten Seite zu navigieren."
         },
         {
           icon: "➡️",
           title: "Die Regeln",
           desc: "Verschiebe die anderen Fahrzeuge nach vorne oder hinten, um den Weg freizumachen. Autos (Länge 2) und Trucks (Länge 3) können nur in ihrer Ausrichtung (horizontal oder vertikal) bewegt werden."
         }
      ],
      nextBtn: "Weiter",
      startBtn: "Verstanden, Los geht's!"
    },
    game: {
      success: "Entkommen!",
      levelSuccessDesc: "Level {level} erfolgreich gelöst.",
      nextLevel: "Nächstes Level",
      backToMenu: "Zurück zum Menü",
      level: "Level",
      moves: "Züge",
      minMoves: "Optimal: {minMoves} Züge"
    }
  },
  planarity: {
    back: "Zurück",
    planarityTag: "Planarity",
    selectLevelTitle: "Level auswählen.",
    selectLevelDesc: "Entwirre das Netzwerk. Verbindungen dürfen sich nicht kreuzen.",
    playLevelPrefix: "Spiele Level",
    tutorial: {
      title: "Willkommen zu Planarity 👇",
      tabs: [
         {
           icon: "🕸️",
           title: "Logik & Geduld",
           desc: "Entwirre den Knoten. Dieses Spiel testet dein räumliches Denken und die Fähigkeit, Chaos in Ordnung zu verwandeln."
         },
         {
           icon: "🔴",
           title: "Das Problem",
           desc: "Rote Linien bedeuten, dass sich zwei Verbindungen kreuzen. Solange auch nur eine Linie rot ist, ist das Level nicht gelöst."
         },
         {
           icon: "✅",
           title: "Die Lösung",
           desc: "Ziehe die Knotenpunkte über den Bildschirm, bis keine Linien mehr überschneiden. Blaue (oder grüne) Linien bedeuten, dass der Weg frei ist."
         }
      ],
      nextBtn: "Weiter",
      startBtn: "Verstanden, Los geht's!"
    },
    game: {
      success: "Entwirrt!",
      levelSuccessDesc: "Level {level} erfolgreich gelöst.",
      nextLevel: "Nächstes Level",
      backToMenu: "Zurück zum Menü",
      level: "Level",
      intersections: "Kreuzungen",
      restart: "Neustart"
    }
  },
  targetDigits: {
    back: "Zurück",
    targetDigitsTag: "Target Digits",
    selectLevelTitle: "Level auswählen.",
    selectLevelDesc: "Schalte Herausforderungen frei. Trainiere dein Gehirn.",
    playLevelPrefix: "Spiele Level",
    tutorial: {
      title: "Willkommen zu Target Digits 👇",
      tabs: [
         {
           icon: "🧠",
           title: "Gehirntraining pur",
           desc: "Dieses Spiel fördert dein logisches Denken, verbessert das Arbeitsgedächtnis und trainiert das schnelle mentale Rechnen. Perfekt, um neuronale Verbindungen zu stärken!"
         },
         {
           icon: "🎯",
           title: "Das Ziel",
           desc: "Oben siehst du sofort die Zielzahl. Deine Aufgabe ist es, genau diese Zahl mit den vorgegebenen Ziffern unten exakt zu errechnen."
         },
         {
           icon: "➡️",
           title: "Die Regeln",
           desc: "Puzzel dich strikt von links nach rechts! Klicke die markierte Zahl an, wähle einen Operator (+, -, *, /) und kombiniere sie, bis du am Ziel bist!"
         }
      ],
      nextBtn: "Weiter",
      startBtn: "Verstanden, Los geht's!"
    },
    game: {
      target: "Ziel",
      noNumbersLeft: "Keine Zahlen mehr übrig.",
      success: "Geschafft!",
      levelSuccessDesc: "Level {level} erfolgreich gelöst.",
      nextLevel: "Nächstes Level",
      backToMenu: "Zurück zum Menü",
      level: "Level"
    }
  },
  turingsGrid: {
    back: "Zurück",
    turingsGridTag: "Turing's Grid",
    selectLevelTitle: "Level auswählen.",
    selectLevelDesc: "Platziere die Nodes, ohne dass sie in der gleichen Reihe, Spalte oder direkt nebeneinander liegen.",
    playLevelPrefix: "Spiele Level",
    tutorial: {
      title: "Willkommen zu Turing's Grid 👇",
      tabs: [
         {
           icon: "🧠",
           title: "Der Sinn des Spiels",
           desc: "Turing's Grid trainiert dein logisches Denken. Du lernst, wie ein Computer zu arbeiten, indem du komplexe Constraints (Bedingungen) entschlüsselst und auf dem Raster anwendest."
         },
         {
           icon: "🟩",
           title: "Das Ziel",
           desc: "Deine Aufgabe ist es, exakt die geforderte Anzahl an Nodes (blauen Knotenpunkten) sicher auf dem Spielfeld zu platzieren."
         },
         {
           icon: "⛔",
           title: "Sichtlinie & Nachbarn",
           desc: "Nodes dürfen sich nicht in derselben Zeile oder Spalte befinden (Sichtlinie). Ausnahme: Eine Firewall blockiert die Sicht! Zudem dürfen sich Nodes niemals direkt berühren (auch nicht diagonal)."
         },
         {
           icon: "♞",
           title: "Der Springer (Schach)",
           desc: "Achtung: Wie der Springer beim Schach, dürfen Nodes nicht in einem 'L'-Muster zueinander stehen (2 Felder geradeaus, 1 zur Seite). Das Raster ist tückisch!"
         }
      ],
      nextBtn: "Weiter",
      startBtn: "Verstanden, Los geht's!"
    },
    game: {
      success: "Bedingungen erfüllt!",
      levelSuccessDesc: "Level {level} erfolgreich gelöst.",
      nextLevel: "Nächstes Level",
      backToMenu: "Zurück zum Menü",
      level: "Level",
      restart: "Neustart"
    }
  }
};

