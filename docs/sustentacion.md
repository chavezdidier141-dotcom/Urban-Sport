# Guion para sustentación – INF 122

## Presentación
Urban & Sport Supply Co. es una tienda web de artículos deportivos. Permite explorar productos, filtrar el catálogo, consultar detalles y enviar mensajes.

## Investigación y elección
Investigué React y Vue. React es una biblioteca para interfaces mantenida por Meta y colaboradores; trabaja con componentes y JSX y tiene un ecosistema amplio, aunque suele combinarse con otras herramientas. Vue es un framework progresivo mantenido por su equipo y comunidad; permite construir interfaces con componentes e integrarse por partes. Elegí Vue por su curva de aprendizaje accesible y porque encaja con la mejora del catálogo.

## Aplicación de Vue
El archivo public/app.js contiene la aplicación Vue. Al iniciar consulta /api/menu y /api/products con fetch. Las propiedades computadas categories y filteredProducts actualizan el catálogo al buscar o seleccionar una categoría. Vue también controla el contador del pedido, el modal y el formulario.

## Servidor y herramientas
server.js configura Express, sirve los archivos estáticos y ofrece endpoints GET y POST. Bootstrap aporta el diseño adaptable y el modal; Bootstrap Icons aporta iconos; Chart.js genera el gráfico de categorías.

## Git y GitHub
El repositorio contiene el código fuente, package.json, .gitignore y documentación. node_modules/ está excluido porque se instala con npm install.

## Fuentes
- https://react.dev/learn
- https://vuejs.org/guide/introduction.html
- https://expressjs.com/
- https://getbootstrap.com/docs/5.3/getting-started/introduction/
