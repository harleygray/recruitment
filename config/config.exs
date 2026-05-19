# This file is responsible for configuring your application
# and its dependencies with the aid of the Config module.
#
# This configuration file is loaded before any dependency and
# is restricted to this project.

# General application configuration
import Config

config :recruitment, :scopes,
  user: [
    default: true,
    module: Recruitment.Accounts.Scope,
    assign_key: :current_scope,
    access_path: [:user, :id],
    schema_key: :user_id,
    schema_type: :id,
    schema_table: :users,
    test_data_fixture: Recruitment.AccountsFixtures,
    test_setup_helper: :register_and_log_in_user
  ]

config :recruitment,
  ecto_repos: [Recruitment.Repo],
  generators: [timestamp_type: :utc_datetime]

# Configure the endpoint
config :recruitment, RecruitmentWeb.Endpoint,
  url: [host: "localhost"],
  adapter: Bandit.PhoenixAdapter,
  render_errors: [
    formats: [html: RecruitmentWeb.ErrorHTML, json: RecruitmentWeb.ErrorJSON],
    layout: false
  ],
  pubsub_server: Recruitment.PubSub,
  live_view: [signing_salt: "f6diB6QB"]

config :live_svelte, ssr: true

config :phoenix_vite, PhoenixVite.Npm,
  assets: [args: [], cd: Path.expand("..", __DIR__)],
  vite: [
    args: ~w(exec -- vite),
    cd: Path.expand("../assets", __DIR__),
    env: %{"MIX_BUILD_PATH" => Mix.Project.build_path()}
  ]

# Configure Elixir's Logger
config :logger, :default_formatter,
  format: "$time $metadata[$level] $message\n",
  metadata: [:request_id]

# Use Jason for JSON parsing in Phoenix
config :phoenix, :json_library, Jason

# Import environment specific config. This must remain at the bottom
# of this file so it overrides the configuration defined above.
import_config "#{config_env()}.exs"
