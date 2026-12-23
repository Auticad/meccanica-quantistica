-- F8: risposte del quiz, schede create dall'AI su richiesta, persona di cui parla una risposta della chat.
CREATE TABLE quiz_attempt (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    question_id text        NOT NULL,           -- le domande stanno in content/quiz.yml
    correct     boolean     NOT NULL,
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX quiz_attempt_question ON quiz_attempt (question_id, id DESC);

ALTER TABLE scientist ADD COLUMN generated boolean NOT NULL DEFAULT false;

ALTER TABLE message
    ADD COLUMN person  text,                    -- slug della scheda da aprire
    ADD COLUMN missing text;                    -- nome di uno scienziato in tema ma senza scheda
