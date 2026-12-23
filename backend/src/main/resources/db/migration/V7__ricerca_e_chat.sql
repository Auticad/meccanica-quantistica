-- F7: brani della ricerca. Uno per sezione, opera, legame, teoria, esperimento o formula.
CREATE TABLE passage (
    id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    key       text  NOT NULL UNIQUE,            -- es. scienziati/bohr/sezione/2, formula/onda-di-de-broglie
    kind      text  NOT NULL,
    node      text  NOT NULL,                   -- a che cosa appartiene: scienziato:bohr, teoria:/schrodinger/tunnel
    heading   text  NOT NULL,
    body      text  NOT NULL,
    sources   jsonb NOT NULL,
    link      text  NOT NULL,
    lab       text,
    hash      text  NOT NULL,
    embedding vector(1536),                     -- NULL finche' manca la chiave OpenAI
    model     text,
    -- le formule LaTeX non sono parole: si tolgono, altrimenti "frac" e "partial" inquinano la ricerca
    tsv       tsvector GENERATED ALWAYS AS (
        setweight(to_tsvector('italian', heading), 'A')
        || setweight(to_tsvector('italian', regexp_replace(body, '\$\$?[^$]+\$\$?', ' ', 'g')), 'B')) STORED
);
CREATE INDEX passage_tsv ON passage USING gin (tsv);
CREATE INDEX passage_node ON passage (node);
-- Poche centinaia di brani: la scansione completa e' esatta e immediata, un indice vettoriale non serve.

-- Consumi. ai_request = una domanda dell'utente; ai_usage = ogni chiamata a pagamento che ne deriva.
CREATE TABLE ai_request (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    kind       text        NOT NULL,
    counted    boolean     NOT NULL,            -- false per indicizzazione e prove: contano solo nella spesa
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_request_time ON ai_request (created_at);

CREATE TABLE ai_usage (
    id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    request_id    uuid           NOT NULL REFERENCES ai_request (id),
    kind          text           NOT NULL,
    provider      text           NOT NULL,
    model         text           NOT NULL,
    input_tokens  integer        NOT NULL,
    output_tokens integer        NOT NULL,
    cost_eur      numeric(12, 6) NOT NULL,      -- prima della chiamata il costo massimo, dopo quello reale
    settled       boolean        NOT NULL DEFAULT false,
    created_at    timestamptz    NOT NULL DEFAULT now()
);
CREATE INDEX ai_usage_time ON ai_usage (created_at);

CREATE TABLE conversation (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title      text        NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE message (
    id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    conversation_id uuid        NOT NULL REFERENCES conversation (id) ON DELETE CASCADE,
    role            text        NOT NULL CHECK (role IN ('UTENTE', 'APP')),
    title           text,
    body            text        NOT NULL,
    sources         jsonb       NOT NULL DEFAULT '[]',
    note            text,                        -- avvisi: ricerca esterna usata, nessuna citazione
    created_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX message_conversation ON message (conversation_id, id);

-- Pagine esterne gia' lette, riusate per 30 giorni.
CREATE TABLE external_page (
    url        text PRIMARY KEY,
    title      text        NOT NULL,
    body       text        NOT NULL,
    fetched_at timestamptz NOT NULL DEFAULT now()
);
