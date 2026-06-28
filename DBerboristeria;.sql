CREATE DATABASE IF NOT EXISTS erboristeria;
USE erboristeria;

CREATE TABLE piante (
    id          INT PRIMARY KEY AUTO_INCREMENT,
    nome        VARCHAR(100) NOT NULL,
    descrizione TEXT
    
);

CREATE TABLE plant_base (
    id     INT PRIMARY KEY AUTO_INCREMENT,
    nome        VARCHAR(100) NOT NULL,
    descrizione TEXT
);
CREATE TABLE proprieta (
    id    INT PRIMARY KEY AUTO_INCREMENT,
    proprieta VARCHAR(100) 
);
CREATE TABLE mix_piante(
   pianta_id INT,
   proprieta_id INT,
   PRIMARY KEY(pianta_id, proprieta_id),
   FOREIGN KEY(pianta_id) REFERENCES piante(id) ON DELETE CASCADE,  /*la foreing key interna che referenzia verso id tabella*/
   FOREIGN KEY(proprieta_id) REFERENCES proprieta(id) ON DELETE CASCADE
);

CREATE TABLE mix_plant_base(
   plant_base_id INT,
   proprieta_id INT,
   PRIMARY KEY(plant_base_id, proprieta_id),
   FOREIGN KEY(plant_base_id) REFERENCES plant_base(id) ON DELETE CASCADE,
   FOREIGN KEY(proprieta_id) REFERENCES proprieta(id) ON DELETE CASCADE
);


/*PLANT BASE*/ 


INSERT INTO proprieta (proprieta) VALUES
('Sedativa'),
('Ansiolitica'),
('Balsamica'),
('Epatoprotettiva'),
('Depurativa'),
('Digestiva'),
('Cicatrizzante'),
('Antispasmodica'),
('Carminativa'),
('Cardiotonica');
INSERT INTO mix_plant_base (plant_base_id, proprieta_id) VALUES
-- 1. Erio Tuss (Tosse/Vie respiratorie)
(1, 3),   -- Balsamica
(1, 6),   -- Digestiva (contiene Zenzero e Liquirizia)
-- 2. Mucillagine di malva (Azione lenitiva locale)
(2, 1),   -- Sedativa (Calmante locale delle mucose)
-- 3. Estratto Rosa Canina (Sostegno/Antiossidante)

-- 4. Grintuss Adulti Sciroppo (Tosse secca e grassa)
(4, 3),   -- Balsamica

-- 5. Immunomix Plus Sciroppo (Difese immunitarie e mucose)
(5, 1),   -- Sedativa/Lenitiva locale

-- 6. Epakur Advanced Sciroppo (Fegato e digestione)
(6, 4),   -- Epatoprotettiva
(6, 5),   -- Depurativa
(6, 6),   -- Digestiva

-- 7. Sedivitax Sciroppo (Sonno e rilassamento)
(7, 1),   -- Sedativa
(7, 2),   -- Ansiolitica
(7, 8),   -- Antispasmodica (riduce le tensioni)

-- 8. Elisine sciroppo (Benessere vie respiratorie)
(8, 3);   -- Balsamica

INSERT INTO mix_piante (pianta_id, proprieta_id) VALUES
(1, 8),   -- Achillea -> Antispasmodica
(1, 6),   -- Achillea -> Digestiva (amaro-eupeptica)
(3, 1),   -- Valeriana -> Sedativa
(3, 2),   -- Valeriana -> Ansiolitica
(5, 1),   -- Melissa -> Sedativa (calmante)
(5, 8),   -- Melissa -> Antispasmodica
(5, 9),   -- Melissa -> Carminativa
(6, 4),   -- Tarassaco -> Epatoprotettiva (colagoga)
(6, 5),   -- Tarassaco -> Depurativa
(7, 1),   -- Lavanda -> Sedativa
(7, 8),   -- Lavanda -> Antispasmodica
(8, 8),   -- Menta piperita -> Antispasmodica
(8, 9),   -- Menta piperita -> Carminativa
(9, 4),   -- Cardo mariano -> Epatoprotettiva
(10, 10), -- Biancospino -> Cardiotonica
(10, 1),  -- Biancospino -> Sedativa
(10, 8),  -- Biancospino -> Antispasmodica
(11, 7),  -- Calendula -> Cicatrizzante
(12, 6),  -- Zenzero -> Digestiva
(13, 8),  -- Liquirizia -> Antispasmodica (gastroprotettiva/antinfiammatoria)
(14, 1),  -- Passiflora -> Sedativa
(14, 2),  -- Passiflora -> Ansiolitica
(14, 8),  -- Passiflora -> Antispasmodica
(15, 1),  -- Camomilla -> Sedativa
(15, 8),  -- Camomilla -> Antispasmodica
(15, 9);  -- Camomilla -> Carminativa

INSERT INTO piante (nome, descrizione) VALUES 
(
    'Achillea',
    'L\'Achillea ha proprietà emmenagoghe; emostatiche; amaro-eupeptiche; spasmolitiche. Le indicazioni sono quindi Amenorrea e dismenorrea; metrorragie; anoressia e dispepsia gastrointestinale; spasmi delle vie digestive e uterine; affezioni venose.'
),
(
    'Alga Aosa',
    'L\'alga Aosa, Ulva lactuca, conosciuta anche col nome di Lattuga di mare, è un alga verde appartenente alla classe delle Cloroficee (Chlorophyceae) e alla famiglia delle Ulvaceae, diffusa in tutto il mondo, alta fino a 30 centimetri, classificata da Carlo Linneo nel 1753. È molto comune nel Mediterraneo e nei mari freddi o temperati.'
),
(
    'Valeriana',
    'La Valeriana (Valeriana officinalis) possiede proprietà sedative e ansiolitiche. Indicata per insonnia, stati d\'ansia, agitazione nervosa e cefalea di origine tensiva. Agisce sul sistema nervoso centrale favorendo il rilassamento.'
),
(
    'Echinacea',
    'L\'Echinacea (Echinacea purpurea) è un immunostimolante di largo impiego. Indicata nella prevenzione e nel treatment delle infezioni delle vie respiratorie, raffreddore e influenza. Stimola la fagocitosi e la produzione di interferone.'
),
(
    'Melissa',
    'La Melissa (Melissa officinalis) ha proprietà calmanti, antispasmodiche e carminative. Indicata per ansia, insonnia, palpitazioni di origine nervosa, colite spastica e dispepsia funzionale.'
),
(
    'Tarassaco',
    'Il Tarassaco (Taraxacum officinale) ha proprietà colagoghe, diuretiche e depurative. Indicato per insufficienza epatica lieve, ritenzione idrica, acne e disturbi reumatici. Ricco di inulina, potassio e vitamine.'
),
(
    'Lavanda',
    'La Lavanda (Lavandula angustifolia) ha proprietà antispasmodiche, sedative e antisettiche. Indicata per stati ansiosi, cefalea, insonnia e uso esterno per piccole ferite, punture di insetti e dermatiti.'
),
(
    'Menta piperita',
    'La Menta piperita (Mentha × piperita) ha proprietà antispasmodiche, carminative e analgesiche locali. Indicata per colon irritabile, nausea, cefalea tensiva e dispepsia. Il mentolo esercita azione rinfrescante e anestetica locale.'
),
(
    'Cardo mariano',
    'Il Cardo mariano (Silybum marianum) ha proprietà epatoprotettive e antiossidanti grazie alla silimarina. Indicato in epatopatie tossiche, steatosi epatica, cirrosi iniziale e come supporto in terapie farmacologiche epatotossiche.'
),
(
    'Biancospino',
    'Il Biancospino (Crataegus oxyacantha) possiede spiccate proprietà cardiotoniche, spasmolitiche e sedative del sistema nervoso centrale. È particolarmente indicato per regolare la pressione arteriosa, contrastare le palpitazioni di origine nervosa, l\'erretismo cardiaco e l\'ansia accompagnata da insonnia.'
),
(
    'Calendula',
    'La Calendula (Calendula officinalis) ha proprietà antinfiammatorie, cicatrizzanti, emollienti e lenitive. Per uso interno è indicata in caso di coliti e dolori mestruali; per uso esterno (creme o oleoliti) è ideale per lenire arrossamenti cutanei, bruciature, piccole ferite e piaghe.'
),
(
    'Zenzero',
    'Lo Zenzero (Zingiber officinale) possiede proprietà antinausea, procinetiche, antinfiammatorie e rinfrescanti del tratto gastrointestinale. È diffusamente indicato per il trattamento della nausea da viaggio (cinetosi), difficoltà digestive, dispepsia e come supporto contro i dolori articolari e reumatici.'
),
(
    'Liquirizia',
    'La Liquirizia (Glycyrrhiza glabra) ha importanti proprietà espettoranti, emollienti, antinfiammatorie e gastroprotettive. È indicata per calmare la tosse e favorire la fluidificazione del catarro, nonché come coadiuvante nel trattamento di acidità gastrica, ulcere dello stomaco e pressione bassa.'
),
(
    'Passiflora',
    'La Passiflora (Passiflora incarnata) ha eccellenti proprietà sedative, ansiolitiche e spasmolitiche sul sistema nervoso. È l\'estratto d\'elezione per il trattamento dell\'insonnia da stress o affaticamento mentale, dell\'ansia generalizzata, dell\'irritabilità e delle manifestazioni dolorose di origine nervosa.'
),
(
    'Camomilla',
    'La Camomilla (Matricaria chamomilla) ha proprietà antispasmodiche, antinfiammatorie, carminative e sedative. Indicata per disturbi gastrointestinali, coliti spastiche, nervosismo, insonnia e uso topico per infiammazioni cutanee.'
);

INSERT INTO plant_base (nome, descrizione) VALUES 
(
    'Erio Tuss',
    'Ingredienti: miele 87%, acqua, estratto glicerico (acqua, stabilizzante: glicerolo, parte di pianta 10%) di Nespolo del Giappone (Eriobotrya japonica (Thunb.) Lindl.) foglie, Pomelo (Citrus maxima (Burm.) Merr.) pericarpo, Piantaggine (Plantago lanceolata L.) parti aeree fiorite, aromi, estratto secco di Liquirizia (Glycyrrhiza glabra L.) radici, estratto glicerico (acqua, stabilizzante: glicerolo, parte di pianta 10%) di Zenzero (Zingiber officinale Rosc.) rizomi, Schisandra (Schisandra chinensis (Turcz.) Baill.) frutti.'
),
(
    'Mucillagine di malva',
    'Mucillagine di Malva (foglie e fiori), che costituisce l\'\'ingrediente attivo principale con proprietà emollienti, lenitive e protettive sulle mucose. Conservanti, solitamente potassio sorbato (e talvolta sodio benzoato), necessari per la conservazione del prodotto liquido. Acqua, come solvente per l\'\'estratto. Alcuni prodotti possono contenere fruttosio come dolcificante.'
),
(
    'Estratto Rosa Canina',
    'Svolge un’azione di sostegno e ricostituente, è naturalmente ricca di vitamina C: favorisce il metabolismo energetico riducendo la stanchezza e l’affaticamento; protegge le cellule dallo stress ossidativo e rigenera la forma ridotta della vitamina E; contribuisce alla normale funzione del sistema immunitario, del sistema nervoso e della funzione psicologica; promuove la formazione del collagene aiutando a mantenere le normali funzioni di vasi sanguigni, ossa, cartilagini, pelle, denti e gengive; incrementa l’assorbimento del ferro.'
),
(
    'Grintuss Adulti Sciroppo',
    'Prodotto 100% naturale a base di complessi molecolari vegetali e miele. Contiene estratti di Piantaggine, Grindelia ed Elicriso, che svolgono un\'\'azione protettiva e lenitiva delle prime vie aeree. Agisce sulla tosse secca contrastando l\'\'irritazione della mucosa e sulla tosse grassa favorendo l\'\'idratazione e l\'\'eliminazione del muco.'
),
(
    'Immunomix Plus Sciroppo',
    'Dispositivo naturale utile per coadiuvare le difese dell\'\'organismo grazie all\'\'estratto liofilizzato di Echinacea (multifrazione Echina2-LMF) e al succo concentrato di Sambuco. La formulazione è completata dalle mucillagini dell\'\'estratto liofilizzato di Malva, che offre un\'\'azione lenitiva locale sulle mucose.'
),
(
    'Epakur Advanced Sciroppo',
    'Formulazione liquida naturale nata per il benessere del fegato e la depurazione dell\'\'organismo. Sfrutta il complesso molecolare Neocuphedrin, a base di Carciofo, Rosmarino e Matè, che supportano la funzionalità epatica e il metabolismo dei grassi. Arricchito con estratto di Cardo Mariano per un\'\'azione antiossidante e protettiva.'
),
(
    'Sedivitax Sciroppo',
    'Integratore fluido studiato per favorire il sonno e il rilassamento diurno grazie alla presenza di Passiflò2-LMF (estratto liofilizzato multifrazione di Passiflora) e della Camomilla. Contiene inoltre estratto di Melissa, utile per ridurre le tensioni e le requietezze di origine nervosa, facilitando il riposo notturno.'
),
(
    'Elisine sciroppo',
    'Elisine è uno sciroppo a base di estratti vegetali selezionati, tradizionalmente utilizzati per favorire la fisiologica funzione espettorante e il benessere delle vie respiratorie. La sua formulazione combina piante come timo, piantaggine, sambuco, pino, altea, viburno, ribes e drosera, note in erboristeria per le loro proprietà emollienti, balsamiche e lenitive. Si consiglia l’assunzione regolare nell’arco della giornata, secondo le modalità indicate, come supporto naturale nei periodi in cui le vie respiratorie risultano più sensibili.'
);
