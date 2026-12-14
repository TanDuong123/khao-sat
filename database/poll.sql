CREATE TABLE IF NOT EXISTS business_poll_votes (
  id uuid PRIMARY KEY,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  first_choice smallint NOT NULL CHECK (first_choice BETWEEN 1 AND 6),
  second_choice smallint CHECK (second_choice BETWEEN 1 AND 6 AND second_choice <> first_choice)
);
