defmodule RecruitmentWeb.StoreQRController do
  use RecruitmentWeb, :controller

  alias Recruitment.Stores

  def show(conn, %{"id" => id}) do
    store = Stores.get_store!(id)
    base_url = RecruitmentWeb.Endpoint.url()

    {:ok, svg} = Stores.generate_qr_code(store, base_url)

    conn
    |> put_resp_content_type("image/svg+xml")
    |> send_resp(200, svg)
  end
end
