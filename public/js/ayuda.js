/* Un solo archivo para las tres páginas */
(function () {
  'use strict';

  var scriptActual = document.currentScript;
  var pagina = (scriptActual && scriptActual.dataset.ayuda) || 'tienda';
  var CONTENIDOS = {

    // TIENDA (index.html) 
    tienda: {
      titulo: 'Ayuda para comprar',
      intro: 'Tocá una pregunta para ver la respuesta.',
      secciones: [
        {
          titulo: 'Recorrer la tienda',
          items: [
            ['¿Cómo me muevo por la página?',
              `<p>Arriba tenés el menú con <strong>Inicio</strong>, <strong>Catálogo</strong> y <strong>Contacto</strong>. Al tocar uno, la página te lleva directo a esa parte.</p>
               <p>En el celular, el menú se abre con el botón <strong>☰</strong> de arriba a la derecha. También podés usar el botón <strong>Ver catálogo</strong> de la portada.</p>`],
            ['¿Cómo busco un producto?',
              `<p>En la sección <strong>Catálogo</strong> hay una barra que dice <strong>"Buscar un producto..."</strong>. Escribí el nombre (o una parte) y la lista se filtra mientras escribís. No hace falta escribir acentos ni mayúsculas: por ejemplo, <strong>"bano"</strong> encuentra "Baño".</p>
               <p>Para volver a ver todos los productos, borrá lo que escribiste.</p>`],
            ['¿Cómo filtro por sección (cocina, baño, habitación, living)?',
              `<p>Arriba de los productos hay botones con las secciones: <strong>Todos</strong>, <strong>Cocina</strong>, <strong>Baño</strong>, <strong>Habitación</strong> y <strong>Living</strong>, más las secciones nuevas que vayamos sumando. Tocá uno y se muestran solo los productos de esa sección. Para volver a ver todo, tocá <strong>Todos</strong>.</p>
               <p>Podés combinar la sección con el buscador y con el orden por precio.</p>`],
            ['¿Cómo ordeno los productos por precio?',
              `<p>Debajo del buscador está el selector <strong>"Ordenar por"</strong>. Elegí <strong>Precio: menor a mayor</strong> o <strong>Precio: mayor a menor</strong>.</p>`],
          ],
        },
        {
          titulo: 'Ver productos',
          items: [
            ['¿Cómo veo el detalle de un producto?',
              `<p>En cada producto tocá <strong>Ver detalle</strong> (o tocá la tarjeta). Se abre una ventana con las fotos, el precio, la descripción y si hay stock.</p>
               <p>Si el producto tiene varias fotos, tocá las miniaturas para verlas en grande.</p>
               <p>Para cerrar la ventana tocá la <strong>×</strong>, tocá afuera de ella o presioná la tecla <strong>Esc</strong>.</p>`],
            ['¿Cómo veo más productos?',
              `<p>El catálogo muestra los primeros productos y, si hay más, aparece el botón <strong>Ver más productos</strong> debajo de la lista. Cada vez que lo tocás se suman más productos, hasta que no quede ninguno por mostrar.</p>`],
            ['¿Qué significa "Sin stock"?',
              `<p>Que el producto se agotó por el momento. Se ve la etiqueta <strong>Sin stock</strong> sobre la foto y el botón de agregar queda desactivado. Si te interesa, escribinos por WhatsApp para consultar cuándo vuelve a estar disponible.</p>`],
          ],
        },
        {
          titulo: 'Carrito y compra',
          items: [
            ['¿Cómo agrego un producto al carrito?',
              `<p>Tocá <strong>Agregar al carrito</strong> en la tarjeta del producto, o dentro de <strong>Ver detalle</strong>.</p>
               <p>Vas a ver un aviso de producto agregado y el numerito del ícono del carrito (arriba a la derecha) va a subir.</p>`],
            ['¿Cómo veo lo que puse en el carrito?',
              `<p>Tocá el ícono del <strong>carrito</strong> de arriba a la derecha. Se abre un panel con tus productos, el precio de cada uno y el total.</p>`],
            ['¿Cómo cambio la cantidad o saco un producto?',
              `<p>Dentro del carrito, cada producto tiene:</p>
               <ul>
                 <li>Botón <strong>+</strong> para sumar una unidad.</li>
                 <li>Botón <strong>−</strong> para restar una unidad. Si queda una sola y restás, el producto sale del carrito.</li>
                 <li>El <strong>tachito</strong> para sacarlo de una vez.</li>
               </ul>
               <p>Si querés empezar de cero, usá <strong>Vaciar carrito</strong> al final del panel.</p>`],
            ['¿Por qué no puedo sumar más unidades?',
              `<p>Porque llegaste al máximo de unidades que tenemos disponibles de ese producto. El botón <strong>+</strong> se desactiva y aparece un aviso.</p>`],
            ['¿Se borra mi carrito si cierro la página?',
              `<p>No. Tu carrito queda guardado en este navegador, así que lo encontrás al volver. Eso sí: solo se ve en el mismo dispositivo y navegador donde lo armaste.</p>`],
            ['¿Cómo finalizo mi compra?',
              `<ol>
                 <li>Abrí el carrito con el ícono de arriba a la derecha.</li>
                 <li>Revisá los productos, las cantidades y el total.</li>
                 <li>Tocá <strong>Finalizar compra por WhatsApp</strong>.</li>
                 <li>Se abre WhatsApp con tu pedido ya escrito. Enviá el mensaje.</li>
                 <li>Te respondemos para coordinar el pago y el envío.</li>
               </ol>
               <p class="ayuda-nota">Tu compra no queda hecha hasta que envíes ese mensaje por WhatsApp. Si no se abre, revisá que tu navegador permita ventanas emergentes.</p>`],
            ['¿Puedo pagar desde la página?',
              `<p>No. En la página armás tu pedido y lo confirmás por WhatsApp; el pago y la entrega los coordinamos ahí, con atención personalizada.</p>`],
          ],
        },
        {
          titulo: 'Contacto',
          items: [
            ['¿Cómo hago una consulta antes de comprar?',
              `<p>Andá a la sección <strong>Contacto</strong> (también te lleva el botón <strong>Escribinos</strong> de la portada) y tocá <strong>Escribir por WhatsApp</strong>. Se abre una conversación con nosotras para consultar disponibilidad, entregas o lo que necesites.</p>`],
            ['¿Dónde encuentro las redes sociales?',
              `<p>En la sección <strong>Contacto</strong>, debajo de WhatsApp, están los botones de <strong>Instagram</strong> y <strong>Facebook</strong>. Al tocarlos se abren nuestras páginas.</p>`],
          ],
        },
      ],
      pie: '¿Seguís con dudas? <a href="#contacto" data-ayuda-cerrar>Escribinos desde Contacto</a>.',
    },

    // PANEL (admin.html)
    admin: {
      titulo: 'Manual del panel de gestión',
      intro: 'Tocá una pregunta para ver cómo se hace. Podés buscar con la barra de abajo.',
      secciones: [
        {
          titulo: 'Ingresar y salir',
          items: [
            ['¿Cómo ingreso al panel y cómo mantengo la sesión iniciada?',
              `<p>En la pantalla de ingreso escribí tu <strong>usuario</strong> y tu <strong>contraseña</strong> y tocá <strong>Iniciar Sesión</strong>. Si algún dato es incorrecto, el sistema te avisa.</p>
               <p>Si tildás <strong>Mantener sesión iniciada</strong>, el panel te recuerda en ese dispositivo y no te pide la contraseña cada vez. Si no la tildás, la sesión se cierra al cerrar el navegador. Con la casilla tildada la sesión dura unos 30 días; sin tildarla, como máximo unas 8 horas.</p>
               <p class="ayuda-nota">Tildala solo en tu celular o computadora personal, nunca en un dispositivo compartido.</p>`],
            ['Me olvidé la contraseña, ¿qué hago?',
              `<p>En la pantalla de ingreso tocá <strong>Cambiar clave</strong>. Te lleva a una página donde ponés tu correo, recibís un código de 6 números y elegís una clave nueva. Ahí también hay un botón de <strong>Ayuda</strong> que explica cada paso.</p>`],
            ['¿Cómo cierro la sesión?',
              `<p>Entrá a <strong>Ajustes</strong> y tocá <strong>Cerrar sesión</strong>. Conviene hacerlo si usás una computadora o celular compartido.</p>
               <p class="ayuda-nota">Si pasa mucho tiempo, el panel puede cerrar la sesión solo y te va a pedir que vuelvas a ingresar. No se pierde nada de lo que ya estaba guardado.</p>`],
          ],
        },
        {
          titulo: 'Moverse por el panel',
          items: [
            ['¿Cómo me muevo entre las pantallas?',
              `<p>Arriba hay cuatro pestañas:</p>
               <ul>
                 <li><strong>Resumen:</strong> cómo viene el negocio (facturación, objetivo, stock y más vendidos).</li>
                 <li><strong>Productos:</strong> el listado para cargar, modificar, ocultar o eliminar productos.</li>
                 <li><strong>Ventas:</strong> el listado de ventas, filtros, PDF, gráficos y productos más vendidos del año.</li>
                 <li><strong>Ajustes:</strong> página principal de la tienda, contraseña y cerrar sesión.</li>
               </ul>`],
            ['¿Para qué sirve la campanita?',
              `<p>La campanita de arriba a la derecha te avisa cuando un producto <strong>se agotó</strong> o le <strong>queda 1 sola unidad</strong>. El numerito rojo indica cuántos avisos hay.</p>
               <p>Tocala para ver la lista y usá <strong>Reponer</strong> para ir directo a editar ese producto y cargar más stock.</p>`],
          ],
        },
        {
          titulo: 'Resumen',
          items: [
            ['¿Qué muestran los cuadros de facturación?',
              `<p>Muestran cuánto vendiste <strong>hoy</strong>, <strong>esta semana</strong> (desde el lunes) y <strong>este mes</strong>, y cuántas ventas fueron en cada período.</p>`],
            ['¿Cómo fijo el objetivo del mes?',
              `<ol>
                 <li>En <strong>Resumen</strong>, en la tarjeta del objetivo, tocá <strong>Fijar objetivo</strong>.</li>
                 <li>Escribí cuántos productos querés vender este mes.</li>
                 <li>Tocá <strong>Guardar objetivo</strong>.</li>
               </ol>
               <p>Después vas a ver una barra con tu avance y el porcentaje logrado. Para cambiar la meta, tocá <strong>Modificar objetivo</strong>. Debajo de la barra, un mensaje compara cómo venís contra el mismo período del mes anterior.</p>`],
            ['¿Qué es "Stock para atender"?',
              `<p>Es la lista de productos que <strong>se agotaron</strong> o que <strong>se están por agotar</strong> (les quedan 5 unidades o menos). Tocá <strong>Reponer</strong> en cualquiera para abrirlo y actualizar el stock.</p>`],
            ['¿Qué es "Más vendidos"?',
              `<p>Es el ranking de los 5 productos con más unidades vendidas. Podés cambiar el período con los botones <strong>7 días</strong>, <strong>30 días</strong> o <strong>Todo</strong>.</p>`],
          ],
        },
        {
          titulo: 'Productos',
          items: [
            ['¿Cómo cargo un producto nuevo?',
              `<ol>
                 <li>Tocá <strong>+ Cargar Producto</strong> (está en Resumen y en Productos).</li>
                 <li>Completá <strong>Nombre</strong>, <strong>Descripción</strong>, <strong>Sección</strong> (elegila del listado o creá una nueva con <strong>+ Agregar sección</strong>), <strong>Precio</strong> y <strong>Stock inicial</strong>. Los campos con <strong>*</strong> son obligatorios.</li>
                 <li>Si querés, agregá hasta 5 fotos.</li>
                 <li>Dejá tildado <strong>Producto visible en tienda</strong> si querés que los clientes lo vean ya.</li>
                 <li>Tocá <strong>Guardar Producto</strong>.</li>
               </ol>
               <p class="ayuda-nota">La sección es la que usan los clientes para filtrar en la tienda: un producto sin sección no aparece al filtrar. Para crear una sección nueva, tocá <strong>+ Agregar sección</strong> debajo del listado, escribí el nombre y tocá <strong>Agregar</strong>: se crea al guardar el producto y pasa a mostrarse también como filtro en la tienda. Si falta un dato obligatorio, el panel marca en rojo qué campo completar.</p>`],
            ['¿Cómo manejo las fotos de un producto?',
              `<p>Podés subir hasta <strong>5 fotos</strong> por producto. Al modificar un producto ves las fotos que ya tiene:</p>
               <ul>
                 <li>El <strong>tilde</strong> marca la <strong>foto principal</strong>, que es la que se ve primero en la tienda. Siempre tiene que haber una principal: para cambiarla, tildá otra.</li>
                 <li>El <strong>tachito</strong> borra esa foto.</li>
               </ul>`],
            ['¿Cómo modifico un producto o repongo stock?',
              `<p>En <strong>Productos</strong>, tocá el lápiz <strong>✏️</strong> del producto, cambiá lo que necesites (sección, precio, stock, descripción, fotos) y tocá <strong>Guardar Producto</strong>. Desde la campanita o desde "Stock para atender" también podés llegar con <strong>Reponer</strong>.</p>`],
            ['¿Cómo oculto un producto sin borrarlo?',
              `<p>Tocá el ícono del <strong>ojo</strong> en la columna <strong>Visible</strong>. Con el ojo tachado, el producto no aparece en la tienda pero sigue guardado; volvé a tocarlo para mostrarlo otra vez. Sirve, por ejemplo, para pausar algo de temporada.</p>`],
            ['¿Cómo elimino un producto?',
              `<p>Con el tachito <strong>🗑️</strong> de la fila. Es una eliminación <strong>permanente</strong>.</p>
               <p class="ayuda-nota">Las ventas que ya registraste con ese producto se conservan con su nombre y precio de ese momento. Si solo querés que no se vea en la tienda, es mejor ocultarlo.</p>`],
            ['¿Qué significan OK, Stock bajo y Sin stock?',
              `<ul>
                 <li><strong>OK:</strong> hay más de 5 unidades.</li>
                 <li><strong>Stock bajo:</strong> quedan entre 1 y 5 unidades.</li>
                 <li><strong>Sin stock:</strong> no quedan unidades. En la tienda se ve como agotado y no se puede comprar.</li>
               </ul>`],
          ],
        },
        {
          titulo: 'Ventas',
          items: [
            ['¿Cómo registro una venta?',
              `<ol>
                 <li>Tocá <strong>+ Cargar Venta</strong> (está en Resumen y en Ventas).</li>
                 <li>Elegí el <strong>producto</strong> y la <strong>cantidad</strong>.</li>
                 <li>Si vendiste más de un producto, tocá <strong>+ Agregar otro producto</strong> y repetí.</li>
                 <li>Revisá el <strong>Total Venta</strong>, que se calcula solo.</li>
                 <li>Tocá <strong>Confirmar Venta</strong>.</li>
               </ol>
               <p>Para quitar un producto de la venta, usá el tachito de esa línea. En la lista solo aparecen los productos con stock disponible.</p>`],
            ['Cuando alguien compra por WhatsApp, ¿la venta se carga sola?',
              `<p class="ayuda-nota">No. Los pedidos de la tienda llegan por WhatsApp y las ventas se registran a mano. Cuando concretes una venta, cargala con <strong>+ Cargar Venta</strong> para que se reflejen en los totales, el ranking de más vendidos y los gráficos.</p>`],
            ['¿Cómo corrijo o elimino una venta?',
              `<p>En <strong>Ventas</strong>, usá el lápiz <strong>✏️</strong> para cambiar productos o cantidades y confirmá. Con el tachito <strong>🗑️</strong> se elimina; antes te pide confirmación.</p>`],
            ['¿Cómo busco ventas por fecha o las ordeno?',
              `<ul>
                 <li><strong>Atajos:</strong> Hoy, Últimos 7 días, Este mes, Mes pasado o Todo.</li>
                 <li><strong>Fechas a medida:</strong> completá <strong>Desde</strong> y <strong>Hasta</strong>.</li>
                 <li><strong>Orden:</strong> con <strong>Ordenar por</strong> elegís por fecha o por precio.</li>
                 <li><strong>Limpiar filtros</strong> vuelve todo a como estaba.</li>
               </ul>
               <p>Se muestran las ventas de a 10; tocá <strong>Ver más</strong> para ver otras. Arriba de la tabla se indica cuántas ventas hay y cuánto suman.</p>`],
            ['¿Cómo descargo un PDF de las ventas?',
              `<p>Filtrá las ventas que querés (por ejemplo, "Este mes") y tocá <strong>Exportar PDF Filtrado</strong>. Se descarga un reporte con esas ventas y el <strong>total de ingresos</strong>. Si no hay ventas filtradas, el panel te avisa.</p>`],
            ['¿Cómo veo los gráficos y comparo años?',
              `<p>Al final de <strong>Ventas</strong> hay dos gráficos de barras, mes por mes: productos vendidos y valor de las ventas. Con el selector <strong>Año</strong> elegís cuál ver.</p>
               <p>Con <strong>Comparar años</strong> elegís dos años y se muestran enfrentados, uno arriba y otro abajo, para ver en cuál vendiste más.</p>`],
            ['¿Cómo veo los productos más vendidos de un año?',
              `<p>Debajo de los gráficos de <strong>Ventas</strong> hay un listado con los productos del año que elegiste en el selector <strong>Año</strong>, ordenados del más vendido (<strong>#1</strong>) al menos vendido, con las unidades de cada uno. Arriba del listado se indica el <strong>total vendido</strong> ese año: cantidad de productos y dinero.</p>
               <p>Se muestran 5 productos; tocá <strong>Ver más</strong> para seguir viendo el resto.</p>
               <p class="ayuda-nota">Solo se tienen en cuenta los productos dados de alta ese año o antes. Los que existían pero no se vendieron quedan al final, con 0 unidades.</p>`],
          ],
        },
        {
          titulo: 'Ajustes',
          items: [
            ['¿Cómo cambio lo que se ve en la página principal de la tienda?',
              `<ol>
                 <li>Entrá a <strong>Ajustes</strong> y tocá <strong>Editar</strong> en "Página principal".</li>
                 <li>Cambiá el <strong>título</strong>, el <strong>subtítulo</strong> y, si querés, la <strong>imagen del inicio</strong> (la nueva reemplaza a la actual).</li>
                 <li>Editá los <strong>mensajes de la franja de valores</strong>; con <strong>+ Agregar mensaje</strong> sumás más.</li>
                 <li>Revisá el <strong>WhatsApp</strong>, <strong>Instagram</strong> y <strong>Facebook</strong>.</li>
                 <li>Tocá <strong>Guardar cambios</strong>.</li>
               </ol>
               <p class="ayuda-nota">El número de WhatsApp va completo, con código de país y sin espacios ni signos. Por ejemplo: 5493516519583. Es el número al que le llegan los pedidos de la tienda.</p>`],
            ['¿Cómo cambio mi contraseña estando adentro del panel?',
              `<p>En <strong>Ajustes</strong>, tocá <strong>Cambiar</strong> en "Contraseña". Escribí la contraseña actual y la nueva (mínimo 6 caracteres) y tocá <strong>Actualizar Contraseña</strong>.</p>`],
          ],
        },
      ],
      pie: '',
    },

    // INGRESO AL PANEL (admin.html, antes de iniciar sesión)
    adminLogin: {
      titulo: 'Ayuda para ingresar',
      intro: 'Tocá una pregunta para ver la respuesta.',
      secciones: [
        {
          titulo: 'Iniciar sesión',
          items: [
            ['¿Cómo ingreso al panel?',
              `<ol>
                 <li>Escribí tu <strong>usuario</strong> y tu <strong>contraseña</strong>.</li>
                 <li>Si querés, tildá <strong>Mantener sesión iniciada</strong>.</li>
                 <li>Tocá <strong>Iniciar Sesión</strong>.</li>
               </ol>
               <p>Si algún dato es incorrecto, el panel te avisa y podés volver a intentar.</p>`],
            ['¿Qué significa "Mantener sesión iniciada"?',
              `<p>Si la tildás, el panel te recuerda en ese dispositivo y no te pide la contraseña cada vez que lo abrís. La sesión dura unos <strong>30 días</strong>.</p>
               <p>Si no la tildás, la sesión se cierra al cerrar el navegador y, de todos modos, dura como máximo unas <strong>8 horas</strong>.</p>
               <p class="ayuda-nota">Tildala solo en tu celular o computadora personal, nunca en un dispositivo compartido.</p>`],
            ['El panel me pide ingresar de nuevo, ¿por qué?',
              `<p>Porque la sesión se venció (pasaron las 8 horas, o los 30 días si habías tildado la casilla) o porque cerraste el navegador sin tener la casilla tildada. Ingresá otra vez: lo que ya estaba guardado no se pierde.</p>`],
            ['¿Cómo cierro la sesión?',
              `<p>Una vez adentro, andá a <strong>Ajustes</strong> y tocá <strong>Cerrar sesión</strong>. Conviene hacerlo si usás un dispositivo compartido.</p>`],
          ],
        },
        {
          titulo: 'Cambiar la contraseña',
          items: [
            ['Me olvidé la contraseña, ¿qué hago?',
              `<ol>
                 <li>En esta pantalla tocá <strong>Cambiar clave</strong>.</li>
                 <li>Escribí tu <strong>correo autorizado</strong> y tocá <strong>Enviar código</strong>.</li>
                 <li>Revisá tu correo: te llega un <strong>código de 6 números</strong> que vale 10 minutos.</li>
                 <li>Escribilo, tocá <strong>Verificar código</strong> y elegí tu <strong>clave nueva</strong> (mínimo 6 caracteres).</li>
                 <li>Tocá <strong>Ir a ingresar</strong> y entrá con la clave nueva.</li>
               </ol>
               <p>La página de cambio de clave tiene su propia ayuda con más detalle.</p>`],
            ['No me llega el código',
              `<p>Esperá un minuto y revisá la carpeta de <strong>spam</strong> o correo no deseado. Verificá que el correo sea el autorizado y esté bien escrito. Después de 60 segundos se habilita el botón <strong>Reenviar código</strong>.</p>`],
            ['Me acuerdo de mi contraseña y quiero cambiarla',
              `<p>Ingresá al panel, andá a <strong>Ajustes</strong>, tocá <strong>Cambiar</strong> en "Contraseña" y completá la contraseña actual y la nueva.</p>`],
          ],
        },
      ],
      pie: '',
    },

    // RECUPERAR CLAVE (recuperar.html) 
    recuperar: {
      titulo: 'Ayuda para cambiar la clave',
      intro: 'Tocá una pregunta para ver la respuesta.',
      secciones: [
        {
          titulo: 'Paso a paso',
          items: [
            ['¿Para qué sirve esta página?',
              `<p>Sirve para elegir una clave nueva si te olvidaste la del panel de gestión. No hace falta saber la clave anterior: alcanza con tener acceso a tu correo.</p>`],
            ['¿Cómo cambio mi clave?',
              `<ol>
                 <li>Escribí tu <strong>correo autorizado</strong> y tocá <strong>Enviar código</strong>.</li>
                 <li>Abrí tu correo: te llegó un <strong>código de 6 números</strong>.</li>
                 <li>Escribí el código en la página y tocá <strong>Verificar código</strong>.</li>
                 <li>Escribí tu <strong>clave nueva</strong> (mínimo 6 caracteres) y repetila en el campo de abajo.</li>
                 <li>Tocá <strong>Guardar clave nueva</strong>.</li>
                 <li>Cuando aparezca el mensaje de que se cambió, tocá <strong>Ir a ingresar</strong> y entrá con la clave nueva.</li>
               </ol>`],
            ['¿Qué correo tengo que poner?',
              `<p>El correo que está autorizado para el panel de gestión, el mismo con el que se configuró tu cuenta. Con otro correo no se envía ningún código.</p>`],
          ],
        },
        {
          titulo: 'Si algo no sale',
          items: [
            ['No me llegó el código',
              `<ul>
                 <li>Esperá un minuto y revisá la carpeta de <strong>spam</strong> o <strong>correo no deseado</strong>.</li>
                 <li>Verificá que el correo esté bien escrito.</li>
                 <li>Si sigue sin llegar, tocá <strong>Reenviar código</strong>. Ese botón se habilita después de 60 segundos; el contador te muestra cuánto falta.</li>
               </ul>`],
            ['El código no funciona',
              `<p>El código vale <strong>10 minutos</strong>. Si pasó ese tiempo, o si lo escribiste mal, pedí uno nuevo con <strong>Reenviar código</strong> y usá el más reciente. Fijate que sean los 6 números completos, sin espacios.</p>`],
            ['Me dice que las claves no coinciden',
              `<p>Las dos claves nuevas tienen que ser exactamente iguales. Volvé a escribirlas con calma y fijate las mayúsculas y los números.</p>`],
            ['¿Y si todavía me acuerdo de mi clave?',
              `<p>No necesitás esta página. Entrá al panel, andá a <strong>Ajustes</strong> y en "Contraseña" tocá <strong>Cambiar</strong>.</p>`],
            ['¿Cómo vuelvo al ingreso sin cambiar nada?',
              `<p>Tocá <strong>← Volver al login</strong>, abajo de todo en la tarjeta.</p>`],
          ],
        },
      ],
      pie: '',
    },
  };

  var claveContenido = pagina === 'admin' ? 'adminLogin' : pagina;
  var contenido = CONTENIDOS[claveContenido] || CONTENIDOS.tienda;

  function crear(etiqueta, clase, html) {
    var nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (html !== undefined) nodo.innerHTML = html;
    return nodo;
  }

  function normalizar(texto) {
    return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  var boton, fondo, modal, buscador, cuerpo, mensajeVacio, cerrar;
  var elementoPrevio = null;
  var overflowPrevio = '';
  var items = []; 
  var secciones = [];

  function construirBoton() {
    boton = crear('button', 'ayuda-boton');
    boton.type = 'button';
    boton.setAttribute('aria-haspopup', 'dialog');
    boton.innerHTML = '<span class="ayuda-boton__icono" aria-hidden="true">?</span><span>Ayuda</span>';
    document.body.appendChild(boton);
  }

  function quitarVentana() {
    if (modal) modal.remove();
    if (fondo) fondo.remove();
    items = [];
    secciones = [];
    buscador = null;
  }

  function construir() {
    fondo = crear('div', 'ayuda-fondo');

    modal = crear('div', 'ayuda-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'ayudaTitulo');
    modal.setAttribute('aria-hidden', 'true');

    var cabecera = crear('div', 'ayuda-cabecera');
    cabecera.innerHTML = '<h2 id="ayudaTitulo"></h2><p></p>';
    cabecera.querySelector('h2').textContent = contenido.titulo;
    cabecera.querySelector('p').textContent = contenido.intro;

    cerrar = crear('button', 'ayuda-cerrar', '&times;');
    cerrar.type = 'button';
    cerrar.setAttribute('aria-label', 'Cerrar ayuda');
    cabecera.appendChild(cerrar);

    var totalPreguntas = contenido.secciones.reduce(function (n, s) { return n + s.items.length; }, 0);
    if (totalPreguntas > 8) {
      buscador = crear('input', 'ayuda-buscador');
      buscador.type = 'search';
      buscador.placeholder = 'Buscar en la ayuda...';
      buscador.setAttribute('aria-label', 'Buscar en la ayuda');
      cabecera.appendChild(buscador);
    }

    cuerpo = crear('div', 'ayuda-cuerpo');

    contenido.secciones.forEach(function (sec) {
      var nodoSeccion = crear('section', 'ayuda-seccion');
      var h3 = crear('h3');
      h3.textContent = sec.titulo;
      nodoSeccion.appendChild(h3);

      var registro = { nodo: nodoSeccion, items: [] };
      sec.items.forEach(function (par) {
        var detalle = crear('details', 'ayuda-item');
        var resumen = crear('summary');
        resumen.textContent = par[0];
        var respuesta = crear('div', 'ayuda-respuesta', par[1]);
        detalle.appendChild(resumen);
        detalle.appendChild(respuesta);

        detalle.addEventListener('toggle', function () {
          if (!detalle.open) return;
          items.forEach(function (it) { if (it.detalle !== detalle) it.detalle.open = false; });
        });

        var it = { detalle: detalle, texto: normalizar(par[0] + ' ' + respuesta.textContent) };
        items.push(it);
        registro.items.push(it);
        nodoSeccion.appendChild(detalle);
      });
      secciones.push(registro);
      cuerpo.appendChild(nodoSeccion);
    });

    mensajeVacio = crear('p', 'ayuda-vacio', 'No encontramos nada con esa palabra. Probá con otra o borrá la búsqueda.');
    mensajeVacio.hidden = true;
    cuerpo.appendChild(mensajeVacio);

    modal.appendChild(cabecera);
    modal.appendChild(cuerpo);
    if (contenido.pie) modal.appendChild(crear('div', 'ayuda-pie', contenido.pie));

    document.body.appendChild(fondo);
    document.body.appendChild(modal);
  }

  function filtrar() {
    var consulta = normalizar(buscador.value).trim();
    var hayResultados = false;
    secciones.forEach(function (sec) {
      var visibles = 0;
      sec.items.forEach(function (it) {
        var coincide = !consulta || it.texto.indexOf(consulta) !== -1;
        it.detalle.hidden = !coincide;
        if (coincide) visibles++;
      });
      sec.nodo.hidden = visibles === 0;
      if (visibles) hayResultados = true;
    });
    mensajeVacio.hidden = hayResultados;
  }

  function abrir() {
    elementoPrevio = document.activeElement;
    overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fondo.classList.add('abierto');
    modal.classList.add('abierto');
    modal.setAttribute('aria-hidden', 'false');
    cuerpo.scrollTop = 0;
    cerrar.focus();
  }

  function cerrarAyuda() {
    if (!modal.classList.contains('abierto')) return;
    fondo.classList.remove('abierto');
    modal.classList.remove('abierto');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = overflowPrevio;
    if (buscador && buscador.value) { buscador.value = ''; filtrar(); }
    items.forEach(function (it) { it.detalle.open = false; });
    if (elementoPrevio && typeof elementoPrevio.focus === 'function') elementoPrevio.focus();
  }

  function enlazarVentana() {
    cerrar.addEventListener('click', cerrarAyuda);
    fondo.addEventListener('click', cerrarAyuda);
    if (buscador) buscador.addEventListener('input', filtrar);

    modal.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('[data-ayuda-cerrar]')) cerrarAyuda();
    });
  }

  function iniciar() {
    construirBoton();
    construir();
    enlazarVentana();
    boton.addEventListener('click', abrir);

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') cerrarAyuda();
    });

    if (pagina === 'admin') {
      var tablero = document.getElementById('seccionDashboard');
      var sincronizar = function () {
        var dentro = !!tablero && tablero.style.display !== 'none';
        var clave = dentro ? 'admin' : 'adminLogin';
        if (clave === claveContenido) return;
        cerrarAyuda();
        quitarVentana();
        claveContenido = clave;
        contenido = CONTENIDOS[clave];
        construir();
        enlazarVentana();
      };
      if (tablero) new MutationObserver(sincronizar).observe(tablero, { attributes: true, attributeFilter: ['style'] });
      sincronizar();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();