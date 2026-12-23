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
`;
