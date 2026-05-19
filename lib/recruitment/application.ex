defmodule Recruitment.Application do
  # See https://hexdocs.pm/elixir/Application.html
  # for more information on OTP Applications
  @moduledoc false

  use Application

  @impl true
  def start(_type, _args) do
    node_js_children =
      if Application.get_env(:live_svelte, :ssr_module) == LiveSvelte.SSR.NodeJS do
        [{NodeJS.Supervisor, [path: LiveSvelte.SSR.NodeJS.server_path(), pool_size: 4]}]
      else
        []
      end

    children =
      [
        RecruitmentWeb.Telemetry,
        Recruitment.Repo,
        {DNSCluster, query: Application.get_env(:recruitment, :dns_cluster_query) || :ignore},
        {Phoenix.PubSub, name: Recruitment.PubSub},
        # Start a worker by calling: Recruitment.Worker.start_link(arg)
        # {Recruitment.Worker, arg},
        # Start to serve requests, typically the last entry
        RecruitmentWeb.Endpoint
      ] ++ node_js_children

    # See https://hexdocs.pm/elixir/Supervisor.html
    # for other strategies and supported options
    opts = [strategy: :one_for_one, name: Recruitment.Supervisor]
    Supervisor.start_link(children, opts)
  end

  # Tell Phoenix to update the endpoint configuration
  # whenever the application is updated.
  @impl true
  def config_change(changed, _new, removed) do
    RecruitmentWeb.Endpoint.config_change(changed, removed)
    :ok
  end
end
