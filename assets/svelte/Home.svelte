<script>
  let { app_name = "phoenix app" } = $props()
</script>

<main class="min-h-screen flex items-center justify-center bg-base-100 text-base-content">
  <div class="text-center">
    <h1 class="text-4xl font-bold">{app_name}</h1>
    <p class="mt-2 opacity-70">Phoenix LiveView + LiveSvelte 0.18</p>
  </div>
</main>
