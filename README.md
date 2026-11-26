# ECOGUÍA · Ecoaldeas y Ecogranjas Sostenibles

**Fundación Ecopiensa Evolution · Versión inicial 0.1 · 26 de noviembre de 2026**

Biblioteca educativa abierta para diseñar **fincas familiares diversificadas** con alimentos, agua, energía, suelo vivo y aprovechamiento responsable. Las ecoaldeas y ecogranjas **no son lo mismo que ECO-CIA**: los excedentes aprovechables pueden trasladarse a ECO-CIA, una unidad independiente de transformación y distribución.

## Abrir la plataforma

- Abre `index.html` en Chrome: funciona sin servidor y sin conexión para el contenido local.
- En GitHub Pages: `Settings → Pages → Deploy from a branch → main / (root)`, si el repositorio todavía no tiene Pages activado.
- Los cambios a las guías del portal se editan en `data/guias.js`. Las fichas extensas viven en `guias/`.

## Fichas disponibles

| Código | Guía | Versión | Alcance |
| --- | --- | --- | --- |
| AC-01 | [Tilapia](guias/piscicultura/tilapia.md) | Borrador técnico 0.1 | agua, biomasa, ración, riesgos, crecimiento orientativo |
| AV-01 | [Gallinas ponedoras](guias/avicultura/gallinas-ponedoras.md) | Borrador técnico 0.1 | fases, dieta, postura, compost |
| BI-01 | [Mosca soldado negra](guias/bioinsumos/mosca-soldado-negra.md) | Borrador técnico 0.1 | sustratos seguros, crianza, aprovechamiento |
| HU-01 | [Tomate](guias/hortalizas/tomate.md) | Borrador técnico 0.1 | semillero, trasplante, cultivo, cosecha |

**Estado:** material educativo preliminar; requiere validación por profesionales de agronomía, zootecnia, veterinaria y acuicultura antes de usarlo como protocolo productivo definitivo.

## Filosofía técnica

1. Diversificación, agroecología, bienestar animal y restauración del suelo.
2. Economía circular **con barreras sanitarias**: nunca trasladar estiércol crudo a estanques o verduras.
3. No recomendar plaguicidas ni fertilizantes sintéticos rutinarios. La bioseguridad, el tratamiento de agua, la vacunación y el tratamiento veterinario indicado no se omiten por el objetivo agroecológico.
4. **No confundir agroecológico con producto certificado orgánico**: cumplimiento normativo, documentación y certificación deben verificarse en Colombia.
5. Datos de crecimiento y costos son **escenarios pedagógicos**, no garantías ni cotizaciones; medir y recalcular localmente.
6. No copiar documentos macro de la Fundación a este repositorio público.

## Estructura

```
index.html                 catálogo web y calculadora
styles.css                 identidad visual adaptable a móviles
app.js                     buscador, filtros, fichas y simulación de costos
data/guias.js              datos estructurados
assets/circuito.svg        infografía original de procesos conectados
guias/                     fichas técnicas extensas con fuentes
docs/criterios-tecnicos.md estándares de publicación y bioseguridad
docs/hoja-de-ruta.md       próximas unidades y fases 3D/RA
```

## Próxima expansión

Peces: cachama, bocachico, especies nativas autorizadas. Animales: pollos de engorde, codornices, cerdos, bovinos, caprinos y abejas. Huerta: lechuga, cilantro, cebolla, fríjol, maíz, yuca, plátano y frutales. Tecnologías: acuaponía, agua lluvia, filtros, compost, lombricultura, energía solar, biodigestores. Publicaciones futuras: modelos 3D y animaciones renderizadas con Blender, conservando siempre guías legibles sin 3D.

**Referencias normativas:** [ICA - agricultura ecológica](https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1), [Resolución 187/2006](https://www.ica.gov.co/normatividad/normas-nacionales/resoluciones/2006/187.aspx), [Resolución 199/2016](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minagricultura_0199_2016.htm).

## Licencias y recursos

No se asigna licencia abierta automáticamente al código ni a la marca. La Fundación podrá definir por separado licencia del contenido, código, fotografías y renders. La imagen del logo institucional original se conserva sin alteración. El SVG de la primera versión es una creación original del portal.
## Ilustraciones reutilizadas

Se reutilizan por URL imágenes conceptuales del repositorio institucional [Ecorecycle](https://github.com/FUNDACIONECOPIENSAEVOLUTION/Ecorecycle/tree/main/assets/biblioteca/ecoaldeas), especialmente los paquetes 01 y 02 de ecoaldeas. Permanecen en el repositorio de origen (no se duplican ni alteran). No deben presentarse como fotografías de instalaciones ejecutadas ni como prueba de rendimiento. Si el repositorio de origen cambia de ruta, las tarjetas conservan su alternativa gráfica y deben actualizarse los enlaces.
