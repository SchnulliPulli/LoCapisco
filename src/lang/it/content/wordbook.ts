/**
 * Wörterbuch zum Antippen (lib/wordlook.ts): Funktionswörter und Alltagswörter, die nicht als Vokabel im Kurs stehen.
 * Zeile: italienisch[,weitere Form]|deutsch. Mehrzahl und weibliche Formen werden abgeleitet. Akzente zählen (e ≠ è).
 * Hier eingetragene Wörter haben Vorrang vor dem Wortschatz.
 */
export const BOOK_WORDS = `
il|der, das (Artikel)
lo|der (Artikel vor s + Konsonant, z, gn …); ihn, es
la|die (Artikel); sie (Objekt)
l'|der, die, das (vor Vokal); ihn, sie
i|die (Mehrzahl, männlich)
gli|die (Mehrzahl, männlich vor Vokal, z, s + Konsonant); ihm, ihnen
le|die (Mehrzahl, weiblich); ihr, Ihnen; sie (Mehrzahl, Objekt)
un,uno|ein; eins
una,un'|eine
e,ed|und
o,oppure|oder
di,d'|von, aus; als (Vergleich)
a,ad|nach, zu, in, an; um (Uhrzeit)
da|von, seit, bei, zu (Person)
in|in, nach, mit (Verkehrsmittel)
con|mit
su|auf, über
per|für; um … zu; durch, wegen
tra,fra|zwischen; in (Zeit)
del,dello,dell',della|von dem / von der, des, der; etwas (di + Artikel)
dei,degli,delle|von den, der; einige (di + Artikel)
al,allo,all',alla|zum, zur; am, im; um (a + Artikel)
ai,agli,alle|zu den, an den; um … Uhr (a + Artikel)
dal,dallo,dall',dalla|vom, von der; seit; beim (da + Artikel)
dai,dagli,dalle|von den; seit; bei den (da + Artikel)
nel,nello,nell',nella|in dem / in der, ins, in die (in + Artikel)
nei,negli,nelle|in den, in die (in + Artikel)
sul,sullo,sull',sulla|auf dem / auf der, über (su + Artikel)
sui,sugli,sulle|auf den, über die (su + Artikel)
col|mit dem (con + il)
coi|mit den (con + i)
senza|ohne
sopra|über, oben
sotto|unter, unten
contro|gegen
verso|in Richtung, gegen; der Vers
durante|während
secondo|laut, nach; zweiter
dopo|nach, danach
prima|vorher, zuerst; erste
davanti|vor, vorne
dietro|hinter
dentro|drinnen, in
fuori|draußen, außerhalb
oltre|über … hinaus; außer
entro|bis spätestens, innerhalb
tramite|durch, mithilfe von
presso|bei, in der Nähe
lungo|lang; entlang
fino|bis
sino|bis
fin|bis; seit
eccetto|außer
salvo|außer; sicher, gerettet
tranne|außer
non|nicht
no|nein
sì|ja
né|weder, noch; und nicht
che|dass; der, die, das (Relativwort); was für ein; als
chi|wer; derjenige, der
cui|den, dem, der (Relativwort nach Präposition); dessen
quale,quali,qual|welche/-r/-s
cosa,cos'|was; die Sache
come,com'|wie; als
dove,dov'|wo, wohin
quando,quand'|wann; wenn, als
quanto,quanta,quanti,quante,quant'|wie viel, wie viele; so viel wie
perché|warum; weil
se|wenn, falls; ob
sé|sich (nach Präposition)
ma|aber, sondern
però|aber, jedoch
anche,anch'|auch
neanche,nemmeno,neppure|auch nicht, nicht einmal
quindi|also, daher
dunque|also
allora|also, dann; damals
infatti|tatsächlich, nämlich
cioè|das heißt
invece|dagegen, stattdessen
mentre|während
finché|solange, bis
poiché,siccome|da, weil
affinché|damit
benché,sebbene,nonostante|obwohl; trotz
purché|vorausgesetzt, dass
appena|kaum, gerade eben; sobald
già|schon
ancora,ancor|noch, noch einmal
mai|nie; jemals
sempre|immer
spesso|oft
poi|dann, danach
adesso,ora|jetzt; die Stunde (ora)
subito|sofort
presto|früh, bald
tardi|spät
ieri|gestern
oggi|heute
domani|morgen
dopodomani|übermorgen
stasera|heute Abend
stamattina|heute Morgen
stanotte|heute Nacht
qui,qua|hier
lì,là|dort
laggiù|dort unten
lassù|dort oben
giù|unten, hinunter
su,sù|auf, über; oben
via|weg; die Straße
molto,molta|sehr; viel
molti,molte|viele
poco,poca|wenig
pochi,poche|wenige
po'|ein bisschen (un po')
più|mehr; plus; nicht mehr (non … più)
meno|weniger
troppo,troppa|zu, zu viel
troppi,troppe|zu viele
tanto,tanta,tant'|so viel, sehr
tanti,tante|so viele
così|so
abbastanza|genug, ziemlich
quasi|fast
solo,soltanto,solamente|nur; allein (solo)
proprio|wirklich, genau; eigen
davvero|wirklich
forse|vielleicht
magari|vielleicht; schön wär’s!
bene,ben|gut
male,mal|schlecht; das Übel
meglio|besser
peggio|schlimmer
migliore,migliori,miglior|besser, beste/-r
peggiore,peggiori|schlechter, schlechteste/-r
maggiore,maggiori,maggior|größer, älter
minore,minori|kleiner, jünger
buon,buono,buona,buoni,buone,buon'|gut
bel,bello,bella,bei,begli,belle,bell'|schön
gran,grande,grandi|groß, großartig
qualcosa,qualcos'|etwas
niente,nulla|nichts
qualcuno,qualcun|jemand
nessuno,nessun,nessuna,nessun'|niemand; kein
qualche|einige, irgendein
qualsiasi,qualunque|jede/-r beliebige
alcuno,alcun,alcuna,alcuni,alcune|einige; (kein)
ogni|jede/-r/-s
ognuno,ciascuno,ciascun,ciascuna|jede/-r (Einzelne)
tutto,tutta,tutti,tutte,tutt'|alles, ganz; alle
entrambi,entrambe|beide
altro,altra,altri,altre,altr'|andere/-r/-s; noch ein
stesso,stessa,stessi,stesse|selbst; derselbe, dieselbe
tale,tali,tal|solch ein, so
certo,certa,certi,certe|sicher; gewiss
vari,varie|verschiedene, mehrere
parecchio,parecchia,parecchi,parecchie|ziemlich viel, etliche
questo,questa,quest'|diese/-r/-s (hier)
questi,queste|diese (Mehrzahl)
quello,quella,quel,quell'|jene/-r/-s, der/die/das dort
quelli,quegli,quei,quelle|jene, die dort
ciò|das, dies
colui,colei,coloro|derjenige, diejenige(n)
io|ich
tu|du
lui|er; ihn, ihm (betont)
lei|sie; Sie (Höflichkeit)
egli,esso|er (schriftsprachlich)
ella,essa|sie (schriftsprachlich)
essi,esse|sie (Mehrzahl, schriftsprachlich)
noi|wir; uns (betont)
voi|ihr; euch (betont)
loro|sie (Mehrzahl); ihr/-e; ihnen
mi,m'|mich, mir
ti,t'|dich, dir
si,s'|sich; man
ci,c'|uns; dort, dorthin; daran
vi,v'|euch; dort
ne,n'|davon, darüber
me|mich, mir (betont oder vor lo/la/li/le/ne)
te|dich, dir (betont oder vor lo/la/li/le/ne)
ce|uns; dort (vor lo/la/li/le/ne)
ve|euch (vor lo/la/li/le/ne)
li|sie (Mehrzahl, männlich, Objekt)
glielo,gliela,glieli,gliele|es/sie ihm, ihr, ihnen, Ihnen
gliene|ihm/ihr/ihnen davon
mio,mia,miei,mie|mein/-e
tuo,tua,tuoi,tue|dein/-e
suo,sua,suoi,sue|sein/-e, ihr/-e; Ihr/-e
nostro,nostra,nostri,nostre|unser/-e
vostro,vostra,vostri,vostre|euer, eure
è|ist
c'è|es gibt, da ist
ci sono|es gibt, da sind
c'era|es gab, da war
c'erano|es gab, da waren
cos'è|was ist
com'è|wie ist
dov'è|wo ist
sono|bin; sind
ho|habe
ha|hat; haben (Höflichkeit)
due|zwei
tre|drei
quattro|vier
cinque|fünf
sei|sechs; bist
sette|sieben
otto|acht
nove|neun
dieci|zehn
undici|elf
dodici|zwölf
tredici|dreizehn
quattordici|vierzehn
quindici|fünfzehn
sedici|sechzehn
diciassette|siebzehn
diciotto|achtzehn
diciannove|neunzehn
venti|zwanzig; die Winde
trenta|dreißig
quaranta|vierzig
cinquanta|fünfzig
sessanta|sechzig
settanta|siebzig
ottanta|achtzig
novanta|neunzig
cento|hundert
mille,mila|tausend
milione,milioni|Million(en)
mezzo,mezza,mezz'|halb; das Mittel (mezzo)
primo,primi,prime|erste/-r/-s
seconda|zweite; je nach (a seconda di)
terzo,terza|dritte/-r/-s
ultimo,ultima,ultimi,ultime|letzte/-r/-s
ecco|hier ist, da ist; genau
beh,be'|na ja, tja
eh|na, nicht wahr?
ah|ah
oh|oh
ehi|hey
mah|na ja, wer weiß
boh|keine Ahnung
uffa|puh, menno
dai|los, komm!; von den (da + i)
basta|es reicht, genug
prego|bitte (gern geschehen)
ciao|hallo, tschüs
grazie|danke
signor,signore,signori|Herr, Herren
signora,signore|Frau, Dame(n)
don|Don (Anrede, z. B. für Pfarrer)
santo,san,santa,sant'|Sankt, heilig
ok,okay|okay
eccetera|und so weiter
abituale|gewohnt, üblich
abituato|gewohnt
accanto|neben, daneben
affare|Geschäft, Angelegenheit
affermativo|bejahend
affettivo|gefühlsmäßig, Gefühls-
albergo|Hotel
almeno|mindestens, wenigstens
altrettanto|ebenso, gleichfalls
amoroso|Liebes-, liebevoll
angelo|Engel
appartenenza|Zugehörigkeit
artificiale|künstlich
asino|Esel
aspetto|Aussehen; Aspekt; ich warte (aspettare)
assai|sehr, ziemlich
beccato|erwischt!
bensì|sondern
bias|Verzerrung, Bias
bisogno|Bedürfnis, Bedarf
breve|kurz
caffettino|Käffchen
canotto|Schlauchboot
cappuccino|Cappuccino
cardiovascolare|Herz-Kreislauf-
carta|Papier; Karte
caso|Fall; Zufall
cattedrale|Kathedrale
certezza|Gewissheit
chiaro|klar, hell
chiarimento|Klärung
chimerico|trügerisch, unerfüllbar
cimitero|Friedhof
classe|Klasse
climatico|Klima-
clinico|klinisch; Kliniker
colmo|Gipfel, Höhe (è il colmo!)
completamente|völlig
complesso|komplex
comunicazione|Kommunikation
comunità|Gemeinschaft
concentrazione|Konzentration
concisione|Knappheit
concreto|konkret
confusione|Verwirrung, Durcheinander
congiuntivo|Congiuntivo (Möglichkeitsform)
conseguenza|Folge
conservante|Konservierungsmittel
considerevole|beträchtlich
contatto|Kontakt
continente|Kontinent
contrario|Gegenteil; gegensätzlich
contributo|Beitrag
cornetto|Hörnchen
cornice|Rahmen
coscienza|Bewusstsein, Gewissen
cosiddetto|sogenannt
cotone|Baumwolle
arabo|arabisch; Araber
accesso|Zugang
debole|schwach
deficit|Defizit
definitivo|endgültig
opportunità|Gelegenheit, Chance
dettaglio|Detail
didattico|didaktisch, Lehr-
differenza|Unterschied
dipendente|Angestellte/-r; abhängig
disconnessione|Abschalten, Trennung vom Netz
divulgazione|Wissensvermittlung
dolce|süß; Süßspeise
doppio|doppelt
drammaticità|Dramatik
eclatante|aufsehenerregend
efficacia|Wirksamkeit
elegante|elegant
elementare|elementar, Grundschul-
energia|Energie
entusiasta,entusiasti,entusiaste|begeistert
esperto|Experte; erfahren
euro|Euro
evidenza|Offensichtlichkeit, Beleg
famiglia,famiglie|Familie
fattore|Faktor
feriale|Werktags-
ferie|Urlaub
festival|Festival
fiamma|Flamme
fiero|stolz
fiera|Messe, Jahrmarkt; stolz
filiera|Lieferkette
filosofico|philosophisch
finto|falsch, unecht
fitto|dicht
fondo|Grund, Boden, Ende
forma|Form
forte|stark; laut
forziere|Schatztruhe
fruttivendolo,fruttivendola|Obsthändler, -in
fuoco|Feuer
gallo|Hahn
genio|Genie
giardiniere|Gärtner
giovedì|Donnerstag
giunta|Zusatz (per giunta: obendrein); Stadtrat
giusto|richtig, gerecht
globale|global
grafico|grafisch; Grafik
guarigione|Heilung
idea|Idee
identico|identisch
impatto|Auswirkung, Aufprall
imperfetto|Imperfetto; unvollkommen
implicazione|Folge, Implikation
importanza|Bedeutung
indagine|Untersuchung, Ermittlung
infedele|untreu
ideale|ideal; Ideal
intelligenza|Intelligenz
intenzione|Absicht
interesse|Interesse
internazionale|international
internet|Internet
intoccabile|unantastbar
irregolare|unregelmäßig
iscritto|Eingeschriebene/-r, Mitglied; angemeldet
ospite|Gast; Gastgeber
lancetta|Zeiger (Uhr)
lasagna|Lasagne
legato|verbunden
letteratura|Literatur
limitato|begrenzt
lince,linci|Luchs
linguistico|sprachlich
lirica|Oper; Lyrik
lusso|Luxus
maestra|Lehrerin
malapena|(a malapena) mit Mühe, kaum
mancanza|Mangel, Fehlen
marginale|nebensächlich
marmellata|Marmelade
martedì|Dienstag
matematica|Mathematik
materiale|Material
mezzanotte|Mitternacht
migliaio,migliaia|(etwa) tausend; Tausende
minuto|Minute
miracolo|Wunder
miscela|Mischung
misto|gemischt
modalità|Art und Weise
modo|Art, Weise
nastro|Band
numeroso|zahlreich
online|online
orario|Uhrzeit, Fahrplan, Öffnungszeit
osservabile|beobachtbar
pallido|blass
parallelo|parallel; Vergleich
participio|Partizip
pecca|Makel
pelo|Haar, Fell
penombra|Halbdunkel
perfino,persino|sogar
perizia|Gutachten; Sachkenntnis
persona|Person
pietà|Mitleid
pizza|Pizza
po|ein bisschen (richtig: un po')
polveroso|staubig
pompiere|Feuerwehrmann
posizione|Position
possibilità|Möglichkeit
presenza|Anwesenheit
preservativo|Kondom
previsione|Vorhersage
principale|Haupt-, wichtigste/-r
privato|privat
probabilità|Wahrscheinlichkeit
produzione|Produktion
professionale|beruflich, professionell
profondamente|tief
provvisorio|vorläufig
pur,pure|auch, ruhig; obwohl
quota|Anteil, Höhe
rado|(di rado) selten
raffinatezza|Raffinesse
ragione|Grund, Recht, Vernunft
rap|Rap
rapido|schnell
raro,rarissimo|selten
rassegnazione|Resignation
realtà|Wirklichkeit
remoto|entfernt; Passato remoto
ricevimento|Empfang, Sprechstunde
riconoscibile|erkennbar
rilievo|Bedeutung; Relief
rinnovato|erneuert
ripetitivo|eintönig
riuscito|gelungen
sacco|Sack; (un sacco di) jede Menge
salute|Gesundheit
schieramento|Lager, Aufstellung
scontato|reduziert; selbstverständlich
scontento|unzufrieden
senso|Sinn
serata|Abend
sesso|Geschlecht; Sex
simbolo|Symbol
smagliante|strahlend
smart|smart
sociale|sozial
soggettivo|subjektiv
solare|Sonnen-, sonnig
solito|üblich; (di solito) normalerweise
somma|Summe
soprattutto|vor allem
sostenitore|Befürworter
specialista|Fachmann, -frau
spinoso|heikel, stachelig
spirito|Geist
stavolta|diesmal
stradale|Straßen-, Verkehrs-
straniero|Ausländer; ausländisch, fremd
strutturato|strukturiert
suol|(suol dire) pflegt
tagliente|scharf, schneidend
tardivo|spät
tartaruga|Schildkröte
team|Team
tecnologia|Technologie
televisivo|Fernseh-
teorico|theoretisch
tessile|Textil-
tipico|typisch
toc|klopf
tradimento|Verrat, Seitensprung
traditore|Verräter
trainer|Trainer
tramezzino|Sandwich, Toastdreieck
trappola|Falle
trentotto|achtunddreißig
turismo|Tourismus
turista|Tourist, -in
ufficiale|offiziell
agenzia|Agentur
eccezione|Ausnahme
equivalenza|Gleichwertigkeit
opzione|Option
osservazione|Beobachtung, Bemerkung
unico|einzig, einzigartig
unregelmäßige|unregelmäßige (deutsch)
valido|gültig
valore|Wert
venditore|Verkäufer
ventidue|zweiundzwanzig
verbo|Verb
versione|Version, Fassung
visitatore|Besucher
volume|Lautstärke; Band
smart working|Homeoffice
working|(smart working) Homeoffice
zebra|Zebra
be|na ja; (va be') schon gut
ani|After (Mehrzahl; nicht: anni)
calle|Gasse (Venedig)
abisso|Abgrund
accorto|umsichtig; bemerkt (accorgersi)
aceto|Essig
acquirente|Käufer
aggettivo|Adjektiv
erba|Gras, Kraut
erbaccia,erbacce|Unkraut
ombra|Schatten
altrui|anderer, fremd
analisi|Analyse
annuo|jährlich
anticipo|Vorschuss; (in anticipo) zu früh
anziché|statt
applicazione|Anwendung, App
appunto|Notiz; genau, eben
argentino|argentinisch, Argentinier
aritmetica|Rechnen, Arithmetik
assenza|Abwesenheit
assessore|Stadtrat, Dezernent
assiduo|eifrig, regelmäßig
attesa|Warten, Erwartung
atteso|erwartet
atto|Akt, Handlung; Urkunde
avanti|vorwärts; herein
avi|Vorfahren
badante|Pflegekraft
banana|Banane
banda|Bande, Kapelle
base|Basis, Grundlage
battaglia|Schlacht
battuta|Witz, Spruch
benevolenza|Wohlwollen
benevolo|wohlwollend
beninteso|wohlgemerkt
benzina|Benzin
bikini|Bikini
bordo|Rand, Bord
botanico|botanisch
bravo|gut, tüchtig
briga|Ärger, Mühe
brillantemente|glänzend
briscola|Briscola (Kartenspiel)
burro|Butter
cactus|Kaktus
camionista|Lkw-Fahrer
capotreno|Zugbegleiter
caraffa|Karaffe
carbonara|Carbonara
cardiologo,cardiologa|Kardiologe, -in
cassa|Kasse
catena|Kette
cattedratico|Lehrstuhlinhaber
cattivo|schlecht, böse
centenario|hundertjährig
centesimo|Cent; Hundertstel
centimetro|Zentimeter
centoquattro|hundertvier
cerniera|Reißverschluss; Scharnier
chiunque|jeder; wer auch immer
cifra|Ziffer, Betrag
ciglio,ciglia|Rand; Wimper(n)
clarinetto|Klarinette
clientela|Kundschaft
cognizione|Kenntnis
colono,coloni|Siedler
colto|gebildet; gepflückt (cogliere)
comune|Gemeinde; gemeinsam, gewöhnlich
consapevole|bewusst
consolazione|Trost
consunto|abgenutzt
contabile|Buchhalter
convento|Kloster
convocazione|Einberufung
costretto|gezwungen
custode|Hausmeister, Wächter
dappertutto|überall
deformazione|Verformung; (professionale) Berufskrankheit
defunto|verstorben
dentiera|Gebiss
diagonale|diagonal
difesa|Verteidigung
direzione|Richtung; Leitung
diserbante|Unkrautvernichter
distributore|Automat; Tankstelle
divieto|Verbot
dotato|begabt; ausgestattet
dottrina|Lehre
dritto|gerade; geradeaus
eccome|und wie!
efficienza|Effizienz
egoismo|Egoismus
elastico|elastisch; Gummiband
elemento|Element
elettronico|elektronisch
emergenza|Notfall
eppure|und doch
esattamente|genau
estivo|sommerlich
falegname|Schreiner
farfalla|Schmetterling
fastidio|Ärger, Belästigung
fede|Glaube; Ehering
feltro|Filz
ferramenta|Eisenwarenladen
fiasco|Reinfall; Korbflasche
figura|Figur; (bella/brutta) Eindruck
filo|Faden, Draht
filosofo|Philosoph
fischietto|Trillerpfeife
fissazione|fixe Idee
fisso|fest
fiuto|Spürsinn
flagrante|offenkundig
focaccia|Focaccia
franchigia|Selbstbehalt; Freibetrag
frattempo|(nel frattempo) inzwischen
frequentazione|Umgang, Besuch
frigo|Kühlschrank
frullatore|Mixer
genuino|echt, unverfälscht
geranio|Geranie
giallastro|gelblich
giurista|Jurist, -in
granché|(non … granché) nichts Besonderes
grano|Weizen; Korn
gruppo|Gruppe
incompiuto|unvollendet
infame|niederträchtig
infelice|unglücklich
intanto|inzwischen
intero|ganz
intorno|rundherum
invasione|Invasion
istruzione|Anweisung; Bildung
opinionista|Kommentator, -in
lamentela|Beschwerde
lampada|Lampe
lavatrice|Waschmaschine
lavorativo|Arbeits-
legatoria|Buchbinderei
leggerezza|Leichtigkeit
leone|Löwe
letteralmente|wörtlich
licenza|Lizenz, Genehmigung
limite|Grenze
linea|Linie
lista|Liste
logopedista|Logopäde, -in
lumaca|Schnecke
mail|E-Mail
malva|Malve
mappa|Karte, Plan
margine|Rand, Spielraum
matita|Bleistift
mattone|Ziegelstein
millanteria|Prahlerei
millesimo|Tausendstel; Miteigentumsanteil
minimo|minimal; Minimum
momento|Moment
moneta|Münze, Währung
montato|montiert; eingebildet
noce|Nuss; (moscata) Muskatnuss
moscato|Muskat-
motivo|Grund
muro|Mauer, Wand
muto|stumm
androne|Hausflur, Eingangshalle
allagato|überschwemmt
nemico|Feind
nondimeno|nichtsdestoweniger
notevole|bemerkenswert
novantotto|achtundneunzig
numero|Nummer, Zahl
odore|Geruch
oggettivamente|objektiv
ortografia|Rechtschreibung
ottantaquattro|vierundachtzig
ottantuno,ottantun|einundachtzig
paio|Paar
palcoscenico|Bühne
panchina|(Park-)Bank
panettiere|Bäcker
panettone|Panettone
panno,panni|Tuch; Wäsche
papavero|Mohn
pari|gleich, gerade
parità|Gleichheit
particolare|besonders; Einzelheit
pazienza|Geduld
pentimento|Reue
perfezione|Perfektion
periodo|Zeitraum; Satzgefüge
perito|Gutachter
pianerottolo|Treppenabsatz
pieno|voll
piglio|Schwung, Auftreten
poliziotto|Polizist
prato|Wiese
preesistente|bereits vorhanden
presente|anwesend; Gegenwart
presidenza|Vorsitz, Präsidentschaft
previdente|vorausschauend
principio|Prinzip; Anfang
privo|(privo di) ohne
proprietà|Eigentum; Eigenschaft
provincia|Provinz
quarantacinque|fünfundvierzig
quarantamila|vierzigtausend
quarantasette|siebenundvierzig
quattromila|viertausend
questura|Polizeipräsidium
ragù|Ragù (Hackfleischsoße)
recente|neu, jüngst
reception|Rezeption
reputazione|Ruf
retro|Rückseite
riga|Zeile, Linie
rimedio|Heilmittel, Abhilfe
riparazione|Reparatur
riserva|Vorrat, Vorbehalt
ritardatario|Nachzügler, Zuspätkommender
rivelatore,rivelatrice|aufschlussreich
rivoluzione|Revolution
rompiscatole|Nervensäge
rovescio,rovescia|Rückseite; (alla rovescia) verkehrt herum
saggezza|Weisheit
sapore|Geschmack
sarto,sarta|Schneider, -in
sbafo|(a sbafo) auf fremde Kosten
scarico|leer (Akku)
scherno|Spott
sciocchezza|Dummheit, Kleinigkeit
scrivente|Schreiber, Unterzeichnende/-r
sedia|Stuhl
semmai|wenn überhaupt, allenfalls
sensato|vernünftig
sensazione|Gefühl, Eindruck
sentore|Anzeichen; Duftnote
sessantadue|zweiundsechzig
sessantuno,sessantun|einundsechzig
settantasei|sechsundsiebzig
sfinito|erschöpft
sfortuna|Pech
sguardo|Blick
sicurezza|Sicherheit
silenzio|Stille
sinuoso|kurvenreich
situazione|Situation
soffitto|Zimmerdecke
solerzia|Eifer
sordità|Taubheit
spazio|Raum, Platz
spazzaneve|Schneepflug
spazzolino|Zahnbürste
specie|Art; besonders
stabilmente|dauerhaft
stagnola|Alufolie
stoppino|Docht
straordinario|außergewöhnlich; Überstunde
strategia|Strategie
stufa|Ofen
stufo|(essere stufo) die Nase voll haben
stupidità|Dummheit
sughero|Kork
tamburello|Tamburin
tappezzeria|Tapete, Polsterung
tappo|Korken, Deckel
targa|Schild, Kennzeichen
tasca|Tasche (an Kleidung)
taxi|Taxi
teatrale|Theater-, theatralisch
tecnico|Techniker; technisch
teglia|Backblech
telecamera|Kamera
tenore|Tenor; (di vita) Standard
tesoro|Schatz
test|Test
tipografia|Druckerei
titolare|Inhaber, -in
torneo|Turnier
tostapane|Toaster
trafelato|außer Atem
tranquillità|Ruhe
trecento|dreihundert
trentuno|einunddreißig
uccello|Vogel
umiliante|demütigend
allegria|Fröhlichkeit
atmosfera|Atmosphäre
utilità|Nutzen
vallata|Tal
vanto|Stolz
varco|Durchgang
velocità|Geschwindigkeit
ventitré|dreiundzwanzig
ventotto|achtundzwanzig
verbale|Protokoll; mündlich, Verb-
veterinario,veterinaria|Tierarzt, -ärztin
video|Video
vocale|Vokal; Sprachnachricht
vuoto|leer
yoga|Yoga
zerbino|Fußmatte
zona|Gegend, Zone
dover|müssen (dovere)
vuol|er/sie will; (vuol dire) bedeutet
siederebbe|würde sitzen (sedere)
persistette|dauerte an (persistere)
completo|vollständig; Anzug
`;

export const BOOK_VERBS = `
chiamare|rufen, anrufen; nennen
mangiare|essen
vergognarsi|sich schämen
diventare|werden
restare|bleiben
sembrare|scheinen
toccare|berühren; an der Reihe sein
esserci|da sein, geben
andarsene|weggehen
farcela|es schaffen
abolire|abschaffen
adorare|anbeten, sehr mögen
affacciarsi|sich hinauslehnen, sich zeigen
agire|handeln
alzarsi|aufstehen
ammettere|zugeben, zulassen
apparire|erscheinen
armonizzare|vereinheitlichen, harmonieren
associare|verbinden
attirare|anziehen
attribuire|zuschreiben
avvertire|warnen; spüren
avvicinare|annähern
avvicinarsi|sich nähern
bastare|genügen
calare|sinken, senken
chiacchierare|plaudern
coincidere|zusammenfallen, übereinstimmen
combinare|kombinieren; anstellen
concentrare|konzentrieren
concentrarsi|sich konzentrieren
condurre|führen
contattare|kontaktieren
convenire|sich lohnen, ratsam sein
degradare|verschlechtern, abbauen
diffidare|misstrauen
discutere|diskutieren
dispiacere|leidtun, missfallen
equivalere|gleichwertig sein
esporre|darlegen, ausstellen
evincere|(sich) ergeben, folgern
evidenziare|hervorheben
fidarsi|vertrauen
guardare|schauen, ansehen
guarire|heilen, gesund werden
imitare|nachahmen
incidere|sich auswirken; einritzen
incorniciare|einrahmen
incorrere|geraten in
indirizzare|richten an, lenken
innamorarsi|sich verlieben
insistere|bestehen auf
intendere|meinen, beabsichtigen
interessare|interessieren
interessarsi|sich interessieren
lamentare|beklagen
lamentarsi|sich beschweren
legare|binden, verbinden
mandare|schicken
mantenere|halten, erhalten
nascondere|verstecken
notare|bemerken
osare|wagen
partecipare|teilnehmen
peccare|sündigen
piantare|pflanzen; sitzen lassen
presupporre|voraussetzen
produrre|herstellen
protrarre|hinausziehen
protrarsi|sich hinziehen
rappare|rappen
razionalizzare|rationalisieren
regolare|regeln
replicare|erwidern; wiederholen
resuscitare|wiederbeleben, auferstehen
riaffiorare|wieder auftauchen
ribattere|entgegnen
rinnovare|erneuern
riprovare|noch einmal versuchen
risultare|sich ergeben, sich erweisen
ritenere|meinen, halten für
ritrovare|wiederfinden
riuscire|gelingen, schaffen
saltare|springen; ausfallen
scontare|ermäßigen
scopare|fegen; (vulgär) Sex haben
segnalare|melden, hinweisen auf
segnare|markieren, notieren
sfumare|abtönen, abschwächen; sich zerschlagen
smettere|aufhören
sparire|verschwinden
sposare|heiraten
sposarsi|heiraten
spostare|verschieben
strutturare|strukturieren
sussurrare|flüstern
telefonare|telefonieren
tentare|versuchen
tradire|verraten, betrügen
trarre|ziehen
trapassare|durchbohren
trasferire|verlegen, übertragen
trasferirsi|umziehen
trasformare|verwandeln
unire|verbinden
urlare|schreien
valere|wert sein, gelten
violare|verletzen, verstoßen gegen
volare|fliegen
volgere|wenden, zugehen auf
abituarsi|sich gewöhnen
accendere|anzünden, einschalten
accorciare|kürzen
accorgersi|bemerken
accusare|beschuldigen; verspüren
affrettarsi|sich beeilen
affrettare|beschleunigen
agitarsi|sich aufregen
agitare|schütteln
allagare|überschwemmen
alzare|heben
annoverare|zählen zu, aufführen
annuire|nicken
apporre|anbringen, setzen
approfittarsi|ausnutzen
approfittare|nutzen
asciugare|trocknen
aspettare|warten, erwarten
assegnare|zuweisen, vergeben
asserire|behaupten
attendere|warten
auspicare|erhoffen
autorizzare|genehmigen
badare|achten auf, sich kümmern
bisognare|nötig sein, müssen
bocciare|durchfallen lassen, ablehnen
calcolare|berechnen
cogliere|pflücken, erfassen
colonizzare|kolonisieren
commettere|begehen
competere|zustehen; konkurrieren
confessare|gestehen
confondere|verwechseln, verwirren
considerare|betrachten, berücksichtigen
consistere|bestehen aus/in
consultare|nachschlagen, konsultieren
costituire|bilden, darstellen
costringere|zwingen
cucire|nähen
descrivere|beschreiben
difendere|verteidigen
dimezzare|halbieren
distanziare|Abstand schaffen
dolersi|bedauern, klagen
domandare|fragen
falciare|mähen
fotografare|fotografieren
giungere|ankommen, gelangen
immaginare|sich vorstellen
importare|wichtig sein; importieren
incasellare|einordnen
inciampare|stolpern
inclinare|neigen
incuriosire|neugierig machen
insediarsi|sich niederlassen, sein Amt antreten
interpellare|befragen
invocare|anrufen, sich berufen auf
liberare|befreien
liberarsi|loswerden, sich befreien
liquidare|abfertigen; auflösen
maneggiare|handhaben
montare|aufbauen, montieren
orientare|ausrichten
orientarsi|sich orientieren
osservare|beobachten
parare|abwehren
pararsi|sich schützen
persistere|andauern, beharren
preoccuparsi|sich Sorgen machen
preoccupare|beunruhigen
raffigurare|darstellen
reinstallare|neu installieren
ricorrere|zurückgreifen auf; sich jähren
rileggere|noch einmal lesen
rimbalzare|abprallen
rincrescere|leidtun
riordinare|aufräumen
risicare|wagen (alt für rischiare)
risiedere|wohnhaft sein; liegen in
risolvere|lösen
risposarsi|wieder heiraten
risposare|wieder heiraten
riunirsi|sich versammeln
riunire|versammeln
rivestire|bekleiden; beziehen
rosicare|nagen
scappare|weglaufen
scapitare|Schaden erleiden
scaricare|abladen, herunterladen
scordare|vergessen
sedere|sitzen
sedersi|sich setzen
sentenziare|urteilen
soffiare|blasen, pusten
somigliare|ähneln
sopraggiungere|hinzukommen, plötzlich eintreten
sorvegliare|überwachen
spuntare|auftauchen, sprießen
staccare|ablösen; Feierabend machen
stringere|drücken, festziehen
stupire|erstaunen
stupirsi|staunen
succedere|passieren, geschehen
svignarsela|sich davonstehlen
svuotare|leeren
tacciare|bezichtigen
tacere|schweigen
tirare|ziehen, werfen
togliere|wegnehmen, ausziehen
tostare|toasten, rösten
tramandare|überliefern
tramare|(Ränke) schmieden
trattenersi|sich zurückhalten; verweilen
trattenere|zurückhalten
travestire|verkleiden
uccidere|töten
vagabondare|umherstreifen
valutare|bewerten, einschätzen
vantare|rühmen, vorweisen
verificare|überprüfen
vertere|sich drehen um, handeln von
vietare|verbieten
volere|wollen
basarsi|beruhen auf
basare|stützen auf
parere|scheinen
`;
