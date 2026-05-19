defmodule Recruitment.Jobs.JobPosting do
  use Ecto.Schema
  import Ecto.Changeset

  schema "job_postings" do
    field :title, :string
    field :description, :string
    field :employment_type, Ecto.Enum, values: [:full_time, :part_time, :casual]
    field :status, Ecto.Enum, values: [:open, :paused, :closed], default: :open
    field :is_similar, :boolean, default: false
    field :communication_prompt, :string
    field :video_required, :boolean, default: false

    belongs_to :store, Recruitment.Stores.Store

    has_many :job_posting_screening_questions,
             Recruitment.Jobs.JobPostingScreeningQuestion,
             on_delete: :delete_all

    has_many :screening_questions,
             through: [:job_posting_screening_questions, :screening_question]

    timestamps(type: :utc_datetime)
  end

  @required_fields ~w(title employment_type store_id)a
  @optional_fields ~w(description status is_similar communication_prompt video_required)a

  def changeset(job_posting, attrs) do
    job_posting
    |> cast(attrs, @required_fields ++ @optional_fields)
    |> validate_required(@required_fields)
    |> validate_length(:title, max: 255)
    |> assoc_constraint(:store)
  end
end
