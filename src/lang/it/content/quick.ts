/** Aufgaben der Schnellspiele „Essere o avere?“ und „Di o da?“ (auch fürs Grammatik-Popup im Fehlertraining) */
export const SE: [string, 0 | 1, string, string][] = [
  // [Satz, 0 = essere / 1 = avere, Form, Begründung]
  ['Ieri Marta ___ andata al cinema.', 0, 'è', 'Bewegung zu einem Ziel → essere'], ['Stamattina ___ bevuto un caffè.', 1, 'ho', 'direktes Objekt (un caffè) → avere'], ['Ieri sera noi ___ mangiato una pizza.', 1, 'abbiamo', 'direktes Objekt (una pizza) → avere'],
  ['Il treno ___ arrivato in ritardo.', 0, 'è', 'arrivare (Bewegung, Ankunft) → essere'], ['I miei nonni ___ nati a Palermo.', 0, 'sono', 'nascere (Veränderung) → essere'], ['Che cosa ___ fatto ieri, Luca?', 1, 'hai', 'fare + direktes Objekt → avere'],
  ['Stanotte (io) ___ dormito male.', 1, 'ho', 'dormire → avere, obwohl ohne Objekt'], ['Anna si ___ alzata alle sette.', 0, 'è', 'reflexives Verb → immer essere'], ['Noi ci ___ divertiti molto.', 0, 'siamo', 'reflexives Verb → immer essere'],
  ['I ragazzi ___ guardato la partita.', 1, 'hanno', 'direktes Objekt (la partita) → avere'], ['Voi ___ partiti presto?', 0, 'siete', 'partire (Bewegung) → essere'], ['Giulia ___ scritto una mail al professore.', 1, 'ha', 'direktes Objekt (una mail) → avere'],
  ['Il film mi ___ piaciuto molto.', 0, 'è', 'piacere → essere'], ['Domenica (io) ___ rimasto a casa.', 0, 'sono', 'rimanere (Bleiben) → essere'], ['Marco ___ lavorato tutto il giorno.', 1, 'ha', 'lavorare → avere, obwohl ohne Objekt'],
  ['Le ragazze ___ uscite alle otto.', 0, 'sono', 'uscire (Bewegung) → essere'], ['Voi ___ capito la domanda?', 1, 'avete', 'direktes Objekt (la domanda) → avere'], ['Paolo ___ stato due volte a Napoli.', 0, 'è', 'essere/stare bilden das Perfekt mit essere'],
  ['Ragazzi, ___ chiuso la porta?', 1, 'avete', 'direktes Objekt (la porta) → avere'], ['Il biglietto ___ costato venti euro.', 0, 'è', 'costare → essere'], ['Mia sorella ___ diventata medico.', 0, 'è', 'diventare (Veränderung) → essere'],
  ['Sabato (noi) ___ camminato per tre ore.', 1, 'abbiamo', 'camminare (Fortbewegung ohne Ziel) → avere'], ['Il poeta ___ morto nel 1321.', 0, 'è', 'morire (Veränderung) → essere'], ['Ieri (io) ___ telefonato a mia madre.', 1, 'ho', 'telefonare → avere (Objekt mit a)'],
  ['La lezione ___ cominciata alle nove.', 0, 'è', 'cominciare ohne Objekt (Sache fängt an) → essere'], ['Il professore ___ cominciato la lezione alle nove.', 1, 'ha', 'cominciare mit direktem Objekt → avere'], ['Stefano ___ corso a casa per la pioggia.', 0, 'è', 'correre mit Ziel (a casa) → essere'],
  ["Stamattina Stefano ___ corso per un'ora nel parco.", 1, 'ha', 'correre als Tätigkeit ohne Ziel → avere'], ['I prezzi ___ aumentati molto.', 0, 'sono', 'aumentare ohne Objekt (Veränderung) → essere'], ["Il padrone di casa ___ aumentato l'affitto.", 1, 'ha', 'aumentare mit direktem Objekt → avere'],
  ['Dopo la gita eravamo stanchi: ___ viaggiato tutta la notte.', 1, 'avevamo', 'viaggiare → avere (hier Trapassato prossimo)'], ['Francesca ___ salita al terzo piano.', 0, 'è', 'salire mit Ziel, ohne Objekt → essere'],
];

export const PP: [string, 0 | 1, string][] = [
  ['Questa è la macchina ___ Paolo.', 0, 'Besitz → di'], ['Abito qui ___ due anni.', 1, 'seit (dauert an) → da'], ['Domani vado ___ Marco.', 1, 'zu/bei Personen → da'],
  ['Sono ___ Torino: ci sono nato.', 0, 'Herkunft mit essere + Stadt → di'], ['Questo treno arriva ___ Milano e prosegue per Roma.', 1, 'Ausgangspunkt (woher?) → da'], ['Vorrei un litro ___ latte.', 0, 'Inhalt/Menge → di'],
  ['Il tavolo è ___ legno.', 0, 'Material → di'], ['Ho comprato un paio di occhiali ___ sole.', 1, 'Verwendungszweck → da'], ['Vuoi qualcosa ___ bere?', 1, 'qualcosa da + Infinitiv'],
  ['Parliamo spesso ___ politica.', 0, 'Thema: parlare di'], ['La «Commedia» è stata scritta ___ Dante.', 1, 'Handelnder im Passiv → da'], ['Mio fratello è più alto ___ me.', 0, 'Vergleich vor Pronomen → di'],
  ['___ bambino giocavo sempre a calcio.', 1, '„als Kind“ = da bambino'], ['Ho deciso ___ cambiare lavoro.', 0, 'decidere di + Infinitiv'], ['Oggi ho molto ___ fare.', 1, 'molto da fare = viel zu tun'],
  ['___ solito mi alzo alle sette.', 0, 'Wendung: di solito'], ['Il tuo voto dipende ___ te.', 1, 'dipendere da'], ['Non mi ricordo ___ lui.', 0, 'ricordarsi di'],
  ['Mi serve una camera ___ letto più grande.', 1, 'Verwendungszweck: camera da letto'], ['Hai bisogno ___ aiuto?', 0, 'avere bisogno di'], ['Giovanna vive ___ sola in centro.', 1, 'da solo/-a = allein'],
  ['Ho finito ___ mangiare.', 0, 'finire di + Infinitiv'], ['Sono appena tornato ___ scuola.', 1, 'Rückkehr von einem Ort → da'], ["Un ragazzo ___ vent'anni ha vinto la gara.", 0, 'Alter: un ragazzo di … anni'],
  ['Per la festa ho comprato un vestito ___ sera.', 1, 'Verwendungszweck: vestito da sera'], ['Preferisco lavorare ___ sera.', 0, 'Tageszeit: di sera'], ['Siamo ancora lontani ___ casa.', 1, 'lontano da = weit weg von'], ['Penso ___ partire domani.', 0, 'pensare di + Infinitiv = vorhaben'],
];
