defmodule RecruitmentWeb.Router do
  use RecruitmentWeb, :router

  import RecruitmentWeb.UserAuth

  pipeline :browser do
    plug :accepts, ["html"]
    plug :fetch_session
    plug :fetch_live_flash
    plug :put_root_layout, html: {RecruitmentWeb.Layouts, :root}
    plug :protect_from_forgery
    plug :put_secure_browser_headers
    plug :fetch_current_scope_for_user
  end

  pipeline :api do
    plug :accepts, ["json"]
  end

  pipeline :superuser do
    plug :require_authenticated_user
    plug :require_superuser
  end

  scope "/", RecruitmentWeb do
    pipe_through :browser

    live "/", HomeLive

    # Public QR applicant landing — no login required
    live "/apply/:store_slug", ApplyLive
  end

  # QR code image endpoint — requires authentication
  scope "/", RecruitmentWeb do
    pipe_through [:browser, :require_authenticated_user]

    get "/stores/:id/qr", StoreQRController, :show
  end

  # Superuser admin panel
  scope "/admin", RecruitmentWeb.Admin do
    pipe_through [:browser, :superuser]

    live_session :admin,
      on_mount: [
        {RecruitmentWeb.UserAuth, :mount_current_scope},
        {RecruitmentWeb.UserAuth, :require_authenticated_user},
        {RecruitmentWeb.UserAuth, :require_superuser}
      ] do
      live "/", DashboardLive
      live "/users", UsersLive
      live "/users/new", UserNewLive, :new
      live "/users/:id", UserShowLive
      live "/stores", StoresLive
      live "/stores/new", StoreNewLive
      live "/stores/:id", StoreShowLive, :show
      live "/screening-questions", ScreeningQuestionsLive
      live "/screening-questions/new", ScreeningQuestionNewLive
    end
  end

  # Store Owner portal — authenticated regular users
  scope "/", RecruitmentWeb do
    pipe_through [:browser, :require_authenticated_user]

    live_session :owner,
      on_mount: [
        {RecruitmentWeb.UserAuth, :mount_current_scope},
        {RecruitmentWeb.UserAuth, :require_authenticated_user}
      ] do
      scope "/", RecruitmentWeb.Owner do
        live "/dashboard", DashboardLive, :index
        live "/stores/:id", StoreLive, :show
        live "/stores/:id/qr", QRLive, :show
        live "/stores/:id/job-postings", JobPostingsLive, :index
        live "/stores/:id/job-postings/new", JobPostingsLive, :new
        live "/stores/:id/job-postings/:posting_id/edit", JobPostingsLive, :edit
      end
    end
  end

  # Other scopes may use custom stacks.
  # scope "/api", RecruitmentWeb do
  #   pipe_through :api
  # end

  # Enable LiveDashboard in development
  if Application.compile_env(:recruitment, :dev_routes) do
    # If you want to use the LiveDashboard in production, you should put
    # it behind authentication and allow only admins to access it.
    # If your application does not have an admins-only section yet,
    # you can use Plug.BasicAuth to set up some basic authentication
    # as long as you are also using SSL (which you should anyway).
    import Phoenix.LiveDashboard.Router

    scope "/dev" do
      pipe_through :browser

      live_dashboard "/dashboard", metrics: RecruitmentWeb.Telemetry
    end
  end

  ## Authentication routes

  scope "/", RecruitmentWeb do
    pipe_through [:browser, :redirect_if_user_is_authenticated]

    get "/users/register", UserRegistrationController, :new
    post "/users/register", UserRegistrationController, :create
  end

  scope "/", RecruitmentWeb do
    pipe_through [:browser, :require_authenticated_user]

    get "/users/settings", UserSettingsController, :edit
    put "/users/settings", UserSettingsController, :update
    get "/users/settings/confirm-email/:token", UserSettingsController, :confirm_email
  end

  scope "/", RecruitmentWeb do
    pipe_through [:browser]

    get "/users/log-in", UserSessionController, :new
    get "/users/log-in/:token", UserSessionController, :confirm
    post "/users/log-in", UserSessionController, :create
    delete "/users/log-out", UserSessionController, :delete
  end
end
