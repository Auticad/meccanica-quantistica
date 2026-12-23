-- Concetti per la ricerca e momento chiave per la linea del tempo.
ALTER TABLE scientist
    ADD COLUMN concepts text[] NOT NULL DEFAULT '{}',
    ADD COLUMN year     smallint,
    ADD COLUMN event    text;
UPDATE scientist SET content_hash = NULL;   -- le schede gia' importate vanno rilette con i campi nuovi
