export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/health") {
      const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM players").first();
      return Response.json({
        ok: true,
        players: row.n,
        riotKeySet: Boolean(env.RIOT_API_KEY),
        adminPasswordSet: Boolean(env.ADMIN_PASSWORD),
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
