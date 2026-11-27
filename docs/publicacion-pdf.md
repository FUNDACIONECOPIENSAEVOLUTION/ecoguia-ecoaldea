# PDF y despliegue

El flujo de GitHub Actions genera un PDF A4 por guía y un compendio usando Chromium y los HTML originales, con el logotipo institucional y atlas. Los enlaces se habilitan solamente si los PDF responden con tipo correcto. La ejecución requiere Actions habilitado y permisos de escritura; comprobar en Actions el resultado y verificar GitHub Pages. Los commits hechos por GITHUB_TOKEN pueden no disparar GitHub Pages configurado desde rama; si ocurre, ejecutar el despliegue existente o realizar un commit humano. No dar por publicados los PDF hasta verificar archivos y web.
