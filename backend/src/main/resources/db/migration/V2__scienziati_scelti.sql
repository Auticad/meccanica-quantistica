-- I 39 scienziati proposti a Pietro il 23 dicembre 2026. Le schede (vita, contributi, opere, fonti) arrivano con F6.
CREATE TABLE field (
    id   smallint PRIMARY KEY,
    name text     NOT NULL UNIQUE
);

CREATE TABLE scientist (
    id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug     text     NOT NULL UNIQUE,
    name     text     NOT NULL,
    field_id smallint NOT NULL REFERENCES field (id),
    position smallint NOT NULL,
    -- Anno di morte, solo per i diritti: NULL = in vita o data incerta (Majorana), quindi opere trattate come protette.
    died     smallint,
    thesis   text     NOT NULL,
    UNIQUE (field_id, position)
);

-- Un'opera diventa libera dal 1 gennaio successivo al settantesimo anno dalla morte: l'elenco si aggiorna da solo.
CREATE FUNCTION rights_protected(died smallint) RETURNS boolean LANGUAGE sql STABLE AS
    $$ SELECT died IS NULL OR died + 70 >= extract(year FROM current_date) $$;

INSERT INTO field (id, name) VALUES
    (1, 'Basi matematiche e classiche'),
    (2, 'Relatività e cosmo'),
    (3, 'Nascita e sviluppo dei quanti'),
    (4, 'Chimica'),
    (5, 'Campi e particelle'),
    (6, 'Fondamenti e informazione quantistica');

INSERT INTO scientist (slug, name, field_id, position, died, thesis) VALUES
    ('fourier', 'Joseph Fourier', 1, 1, 1830, 'Ogni segnale periodico è una somma di onde semplici.'),
    ('hamilton', 'William Rowan Hamilton', 1, 2, 1865, 'La dinamica scritta con l’energia, la forma che la meccanica quantistica eredita.'),
    ('maxwell', 'James Clerk Maxwell', 1, 3, 1879, 'Le equazioni del campo elettromagnetico e la luce come onda.'),
    ('boltzmann', 'Ludwig Boltzmann', 1, 4, 1906, 'L’entropia come conteggio degli stati microscopici.'),
    ('hilbert', 'David Hilbert', 1, 5, 1943, 'Gli spazi in cui vivono gli stati quantistici.'),
    ('noether', 'Emmy Noether', 1, 6, 1935, 'A ogni simmetria continua corrisponde una grandezza conservata.'),
    ('von-neumann', 'John von Neumann', 1, 7, 1957, 'La formulazione matematica rigorosa della meccanica quantistica.'),
    ('lorentz', 'Hendrik Lorentz', 2, 1, 1928, 'Le trasformazioni di spazio e tempo che portano il suo nome.'),
    ('minkowski', 'Hermann Minkowski', 2, 2, 1909, 'Spazio e tempo uniti in un’unica geometria.'),
    ('einstein', 'Albert Einstein', 2, 3, 1955, 'Relatività ristretta e generale, e i quanti di luce.'),
    ('schwarzschild', 'Karl Schwarzschild', 2, 4, 1916, 'La prima soluzione esatta delle equazioni di Einstein.'),
    ('chandrasekhar', 'Subrahmanyan Chandrasekhar', 2, 5, 1995, 'La massa limite delle nane bianche.'),
    ('penrose', 'Roger Penrose', 2, 6, NULL, 'Le singolarità come conseguenza della relatività generale.'),
    ('hawking', 'Stephen Hawking', 2, 7, 2018, 'I buchi neri emettono radiazione.'),
    ('planck', 'Max Planck', 3, 1, 1947, 'L’energia scambiata a pacchetti: nasce la costante h.'),
    ('marie-curie', 'Marie Curie', 3, 2, 1934, 'La radioattività come proprietà dell’atomo.'),
    ('rutherford', 'Ernest Rutherford', 3, 3, 1937, 'Il nucleo atomico scoperto con la diffusione di particelle.'),
    ('bohr', 'Niels Bohr', 3, 4, 1962, 'Livelli discreti nell’atomo e principio di complementarità.'),
    ('sommerfeld', 'Arnold Sommerfeld', 3, 5, 1951, 'La struttura fine e la costante α.'),
    ('de-broglie', 'Louis de Broglie', 3, 6, 1987, 'A ogni particella è associata un’onda.'),
    ('heisenberg', 'Werner Heisenberg', 3, 7, 1976, 'La meccanica delle matrici e il principio di indeterminazione.'),
    ('born', 'Max Born', 3, 8, 1970, 'Il modulo quadro della funzione d’onda è una probabilità.'),
    ('schrodinger', 'Erwin Schrödinger', 3, 9, 1961, 'L’equazione d’onda della materia.'),
    ('pauli', 'Wolfgang Pauli', 3, 10, 1958, 'Il principio di esclusione e le matrici dello spin.'),
    ('dirac', 'Paul Dirac', 3, 11, 1984, 'L’equazione relativistica dell’elettrone e la notazione bra-ket.'),
    ('bose', 'Satyendra Nath Bose', 3, 12, 1974, 'La statistica delle particelle indistinguibili come i fotoni.'),
    ('fermi', 'Enrico Fermi', 3, 13, 1954, 'La statistica dei fermioni e la teoria del decadimento beta.'),
    ('majorana', 'Ettore Majorana', 3, 14, NULL, 'Particelle che coincidono con la propria antiparticella.'),
    ('mendeleev', 'Dmitrij Mendeleev', 4, 1, 1907, 'La tavola periodica e la previsione di elementi mancanti.'),
    ('pauling', 'Linus Pauling', 4, 2, 1994, 'Il legame chimico spiegato con la meccanica quantistica.'),
    ('kohn', 'Walter Kohn', 4, 3, 2016, 'La teoria del funzionale della densità.'),
    ('feynman', 'Richard Feynman', 5, 1, 1988, 'La somma sui cammini e i diagrammi dell’elettrodinamica quantistica.'),
    ('wu', 'Chien-Shiung Wu', 5, 2, 1997, 'L’esperimento che mostra la violazione della parità.'),
    ('bell', 'John Stewart Bell', 6, 1, 1990, 'La disuguaglianza che separa i quanti dalle teorie locali a variabili nascoste.'),
    ('bohm', 'David Bohm', 6, 2, 1992, 'Un’interpretazione con traiettorie definite, guidate dall’onda.'),
    ('everett', 'Hugh Everett III', 6, 3, 1982, 'L’interpretazione a stati relativi, detta a molti mondi.'),
    ('aspect', 'Alain Aspect', 6, 4, NULL, 'Le prove sperimentali sulle disuguaglianze di Bell con fotoni.'),
    ('zeilinger', 'Anton Zeilinger', 6, 5, NULL, 'Il teletrasporto quantistico realizzato in laboratorio.'),
    ('shor', 'Peter Shor', 6, 6, NULL, 'L’algoritmo quantistico che fattorizza i numeri interi.');
