-- DBerbolarium.sql

SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS DBerbolarium;
USE DBerbolarium;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS mix_piante;
DROP TABLE IF EXISTS piante;
DROP TABLE IF EXISTS proprieta;
DROP TABLE IF EXISTS utenti;
DROP TABLE IF EXISTS preferiti;
DROP TABLE IF EXISTS articoli;
SET FOREIGN_KEY_CHECKS = 1;

-- Tabella Piante
CREATE TABLE IF NOT EXISTS piante (
    id          INT PRIMARY KEY AUTO_INCREMENT,
    nome        VARCHAR(100) NOT NULL,
    descrizione TEXT,
    immagine    VARCHAR(255) DEFAULT NULL
);

-- Tabella Proprieta
CREATE TABLE IF NOT EXISTS proprieta (
    id        INT PRIMARY KEY AUTO_INCREMENT,
    proprieta VARCHAR(100) 
);

-- Tabella Utenti
CREATE TABLE IF NOT EXISTS utenti (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cognome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    compleanno DATE NOT NULL
);

-- Tabella Mix Piante
CREATE TABLE IF NOT EXISTS mix_piante(
    pianta_id INT,
    proprieta_id INT,
    PRIMARY KEY(pianta_id, proprieta_id),
    FOREIGN KEY(pianta_id) REFERENCES piante(id) ON DELETE CASCADE,
    FOREIGN KEY(proprieta_id) REFERENCES proprieta(id) ON DELETE CASCADE
);

-- Tabella Preferiti
CREATE TABLE IF NOT EXISTS preferiti (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utente_id INT NOT NULL,
    pianta_id INT NOT NULL,
    data_aggiunta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(utente_id) REFERENCES utenti(id) ON DELETE CASCADE,
    FOREIGN KEY(pianta_id) REFERENCES piante(id) ON DELETE CASCADE,
    UNIQUE KEY unique_pref (utente_id, pianta_id)
);

-- Tabella Articoli
CREATE TABLE IF NOT EXISTS articoli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utente_id INT NOT NULL,
    titolo VARCHAR(255) NOT NULL,
    testo TEXT NOT NULL,
    immagine VARCHAR(255) DEFAULT NULL,
    categoria VARCHAR(100),
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(utente_id) REFERENCES utenti(id) ON DELETE CASCADE
);

-- Inserimento Proprietà
INSERT INTO proprieta (id, proprieta) VALUES
(1, 'Sedativa'), (2, 'Ansiolitica'), (3, 'Balsamica'), (4, 'Epatoprotettiva'), (5, 'Depurativa'),
(6, 'Digestiva'), (7, 'Cicatrizzante'), (8, 'Antispasmodica'), (9, 'Carminativa'), (10, 'Cardiotonica');

-- Inserimento Piante
INSERT INTO piante (id, nome, descrizione, immagine) VALUES
(1, 'Camomilla', 'La Camomilla (Matricaria chamomilla) è nota fin dall\'antichità per le sue spiccate proprietà antispasmodiche, antinfiammatorie e lenitive. Svolge un’azione distensiva sulla muscolatura liscia del tratto gastrointestinale, favorendo la digestione e attenuando dolori addominali e gonfiori. È inoltre ampiamente utilizzata per favorire il rilassamento psicofisico e un sonno fisiologico.', 'img/camomilla.jpg'),
(2, 'Mentha', 'La Mentha (Mentha x piperita) possiede elevate concentrazioni di mentolo, responsabile del suo caratteristico effetto rinfrescante e analgesico locale. Esplica un’importante azione carminativa, stimolando la secrezione biliare e aiutando la digestione. È particolarmente indicata nei casi di dispepsia, nausea, flatulenza e disturbi da sindrome dell\'intestino irritabile.', 'img/mentha.jpg'),
(3, 'Valeriana', 'La Valeriana (Valeriana officinalis) è una delle piante officinali più note per contrastare gli stati d’ansia, l\'irrequietezza e i disturbi del sonno. I suoi principi attivi, tra cui gli acidi valerenici, agiscono sul sistema nervoso centrale modulando la trasmissione GABAergica, favorendo un addormentamento più rapido e migliorando la qualità complessiva del riposo notturno.', 'img/valeriana.jpg'),
(4, 'Mellissa', 'La Melissa (Melissa officinalis) coniuga un’azione sedativa e ansiolitica sul sistema nervoso centrale a un’efficace attività antispasmodica sull’apparato digerente. È la risorsa ideale in presenza di somatizzazioni d’ansia che si riflettono sullo stomaco e sull’intestino, come gastriti nervose, spasmi digestivi, tachicardia e sbalzi d\'umore.', 'img/melissa.jpg'),
(5, 'Passiflora', 'La Passiflora (Passiflora incarnata) è rinomata per la sua spiccata azione sedativa, ansiolitica e antispasmodica. I flavonoidi e gli alcaloidi in essa contenuti stimolano i recettori del GABA, aiutando a ridurre la tensione muscolare e mentale, l\'iperattività cerebrale e le manifestazioni ansiose, oltre a supportare un sonno naturale senza causare sonnolenza residua al risveglio.', 'img/passiflora.jpg'),
(6, 'Cardo Mariano', 'Il Cardo Mariano (Silybum marianum) è un eccellente epatoprotettivo grazie alla presenza della silimarina, un complesso di flavonolignani capace di proteggere e rigenerare le cellule epatiche. Promuove la sintesi proteica nel fegato, protegge da tossine e radicali liberi, supporta la funzionalità biliare e facilita i processi di disintossicazione organica.', 'img/cardo_mariano.jpg'),
(7, 'Carciofo', 'Il Carciofo (Cynara scolymus) è ricco di cinarina e flavonoidi, principi attivi che stimolano la produzione e la secrezione di bile (azione coleretica e colagoga). È uno dei rimedi naturali più efficaci per favorire la funzione epatica, purificare l\'organismo, migliorare i processi digestivi complessi e mantenere sotto controllo i livelli fisiologici di colesterolo nel sangue.', 'img/carciofo.jpg'),
(8, 'Finocchio', 'Il Finocchio (Foeniculum vulgare) è celebre per le sue proprietà carminative, stimolanti della motilità gastrointestinale e antispasmodiche. Riduce efficacemente la formazione di gas intestinale, alleviando meteorismo, aerofagia e dolori colici sia negli adulti che nei bambini. Supporta inoltre la secrezione gastrica e la digestione.', 'img/finocchio.jpg'),
(9, 'Tarassaco', 'Il Tarassaco (Taraxacum officinale), conosciuto anche come Dente di Leone, offre una potente azione depurativa epato-biliare e diuretica. Le sue sostanze amare (tarassacina) stimolano la digestione e la diuresi, facilitando l\'eliminazione delle tossine metaboliche e dei liquidi in eccesso e sostenendo la salute dei reni e del fegato.', 'img/tarassaco.jpg'),
(10, 'Biancospino', 'Il Biancospino (Crataegus oxyacantha) è considerato la "pianta del cuore" per le sue spiccate proprietà cardiotoniche, vasodilatatrici e ipotensive. Ricco di flavonoidi e proantocianidine, migliora l\'irrorazione sanguigna del miocardio, regolarizza il ritmo cardiaco ed esercita un’azione sedativa generale utile in caso di palpitazioni e ansia accompagnata da tensione arteriosa.', 'img/biancospino.jpg'),
(11, 'Aloe Vera', 'L\'Aloe Vera (Aloe barbadensis Miller) vanta straordinarie proprietà cicatrizzanti, riparatrici, lenitive ed emollienti. Il gel estratto dalle sue foglie protegge e idrata le mucose e la pelle, accelerando la rigenerazione tissutale. Assunta per uso interno, svolgendo un’azione gastroprotettiva e antinfiammatoria sui tessuti gastrici e intestinali.', 'img/aloe_vera.jpg'),
(12, 'Zenzero', 'Lo Zenzero (Zingiber officinale) è un potente digestivo, procinetico e antinausea riconosciuto dalla medicina scientifica. I gingeroli in esso contenuti accelerano lo svuotamento gastrico, prevengono il vomito (anche da chinetosi o gravidanza), stimolano le secrezioni digestive ed esercitano una valida azione antinfiammatoria ed antiossidante.', 'img/zenzero.jpg'),
(13, 'Anice Verde', 'L\'Anice Verde (Pimpinella anisum) possiede spiccate proprietà carminative, digestive e balsamiche. L\'anetolo contenuto nell\'olio essenziale blocca i processi di fermentazione intestinale, riduce i dolori addominali da gonfiore ed esercita un\'azione rilassante sulla muscolatura liscia dell\'apparato digerente e respiratorio.', 'img/anice_verde.jpg'),
(14, 'Tiglio', 'Il Tiglio (Tilia cordata / Tilia platyphyllos) è impiegato per le sue proprietà sedative, ansiolitiche, emollienti e antispasmodiche. Favorisce il rilassamento del sistema nervoso e della muscolatura, ed è un ottimo coadiuvante nelle sindromi da raffreddamento e nella gestione dell\'insonnia legata a stati di stress corporeo e mentale.', 'img/tiglio.jpg'),
(15, 'Lavanda', 'La Lavanda (Lavandula angustifolia) esercita un’azione riequilibrante sul sistema nervoso centrale, contrastando stati di agitazione, cefalee tensive, sbalzi d\'umore e disturbi del sonno. In ambito digestivo agisce come antispasmodico e carminativo leggero, aiutando a placare dolori colici e digestione lenta di origine nervosa.', 'img/lavanda.jpg');

-- Inserimento Utenti
INSERT INTO utenti (nome, cognome, email, password, compleanno)
VALUES
    ('Mario', 'Rossi', 'mario@esempio.it', 'password123', '1995-04-12'),
    ('Luigi', 'Verdi', 'luigi@esempio.it', 'password456', '1990-11-23'),
    ('Anna', 'Bianchi', 'anna@esempio.it', 'password789', '2001-08-05');

-- Inserimento Relativi Mix
INSERT INTO mix_piante (pianta_id, proprieta_id) VALUES
(1, 8), (1, 6), (3, 1), (3, 2), (5, 1), (5, 8), (5, 9), (6, 4), (6, 5), (7, 1), (7, 8), 
(8, 8), (8, 9), (9, 4), (10, 10), (10, 1), (10, 8), (11, 7), (12, 6), (13, 8), (14, 1), 
(14, 2), (14, 8), (15, 1), (15, 8), (15, 9);