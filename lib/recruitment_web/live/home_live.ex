defmodule RecruitmentWeb.HomeLive do
  use RecruitmentWeb, :live_view

  @impl true
  def mount(_params, _session, socket) do
    {:ok, assign(socket, app_name: "recruitment")}
  end

  @impl true
  def render(assigns) do
    ~H"""
    <.svelte name="Home" props={%{app_name: @app_name}} />
    """
  end
end
