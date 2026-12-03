/* Hosting statico del sito su Sites: l'export di Next è già tutto in `out/`,
   quindi all'hosting non serve nessun server, solo i file. */
const hostingStatico = {
  async fetch(request, env) {
    const risposta = await env.ASSETS.fetch(request);

    /* Un indirizzo sbagliato deve mostrare la 404 disegnata dal sito, non
       quella bianca di default: il file esiste perché Next lo genera. */
    if (risposta.status === 404) {
      const nonTrovata = await env.ASSETS.fetch(
        new URL("/404.html", request.url),
      );
      if (nonTrovata.ok) {
        return new Response(nonTrovata.body, {
          status: 404,
          headers: nonTrovata.headers,
        });
      }
    }

    return risposta;
  },
};

export default hostingStatico;
